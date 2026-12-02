declare module "@svg-maps/india" {
  export interface IndiaSvgLocation {
    id: string;
    name: string;
    path: string;
  }
  const map: {
    label: string;
    viewBox: string;
    locations: IndiaSvgLocation[];
  };
  export default map;
}
