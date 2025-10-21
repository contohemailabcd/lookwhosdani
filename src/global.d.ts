declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}

declare module "*.scss" {
  const content: { [className: string]: string };
  export default content;
}

// Allow side-effect imports of CSS files
declare module "./globals.css";
declare module "@/app/globals.css";
