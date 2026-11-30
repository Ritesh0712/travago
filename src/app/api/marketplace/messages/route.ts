import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const withUserId = searchParams.get("withUserId");

    if (withUserId) {
      let targetUser = await prisma.user.findUnique({
        where: { id: withUserId },
        select: { id: true, name: true, profilePhoto: true, role: true },
      });

      // If not a user id, check if it's a creatorProfile id
      let targetUserId = withUserId;
      if (!targetUser) {
        const creator = await prisma.creatorProfile.findUnique({
          where: { id: withUserId },
          include: {
            user: {
              select: { id: true, name: true, profilePhoto: true, role: true },
            },
          },
        });
        if (creator) {
          targetUser = creator.user;
          targetUserId = creator.userId;
        }
      }

      const messages = await prisma.marketplaceMessage.findMany({
        where: {
          OR: [
            { senderId: auth.user.id, receiverId: targetUserId },
            { senderId: targetUserId, receiverId: auth.user.id },
          ],
        },
        orderBy: { createdAt: "asc" },
        include: {
          sender: {
            select: { id: true, name: true, profilePhoto: true, role: true },
          },
          receiver: {
            select: { id: true, name: true, profilePhoto: true, role: true },
          },
        },
      });

      return NextResponse.json({ messages, targetUser });
    }

    // Return conversation list (unique users user has chatted with)
    const allMessages = await prisma.marketplaceMessage.findMany({
      where: {
        OR: [{ senderId: auth.user.id }, { receiverId: auth.user.id }],
      },
      orderBy: { createdAt: "desc" },
      include: {
        sender: {
          select: { id: true, name: true, profilePhoto: true, role: true },
        },
        receiver: {
          select: { id: true, name: true, profilePhoto: true, role: true },
        },
      },
    });

    const userMap = new Map();
    for (const msg of allMessages) {
      const other = msg.senderId === auth.user.id ? msg.receiver : msg.sender;
      if (!userMap.has(other.id)) {
        userMap.set(other.id, {
          user: other,
          lastMessage: msg.content,
          lastMessageAt: msg.createdAt,
        });
      }
    }

    return NextResponse.json({
      conversations: Array.from(userMap.values()),
    });
  } catch (error) {
    console.error("GET /api/marketplace/messages error:", error);
    return NextResponse.json(
      { error: "Failed to fetch messages." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const { receiverId, content } = body;

    if (!receiverId || !content || !content.trim()) {
      return NextResponse.json(
        { error: "Receiver ID and message content are required." },
        { status: 400 }
      );
    }

    const message = await prisma.marketplaceMessage.create({
      data: {
        senderId: auth.user.id,
        receiverId,
        content: content.trim(),
      },
      include: {
        sender: {
          select: { id: true, name: true, profilePhoto: true },
        },
      },
    });

    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    console.error("POST /api/marketplace/messages error:", error);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 }
    );
  }
}
