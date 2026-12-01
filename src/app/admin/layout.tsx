export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <div hidden data-hide-whatsapp />
      {children}
    </>
  );
}
