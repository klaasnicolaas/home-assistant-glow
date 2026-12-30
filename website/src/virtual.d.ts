// Starlight's own components, imported through its virtual modules so overrides keep working.
declare module 'virtual:starlight/components/*' {
  const Component: (props: Record<string, unknown>) => any;
  export default Component;
}
