/** Demo microsites render their own chrome (demo banner + themed footer). */
export default function DemoLayout({ children }: LayoutProps<"/[locale]">) {
  return children;
}
