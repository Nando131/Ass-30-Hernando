export const metadata = {
  title: "Student App",
  description: "Student Detail with Breadcrumb & Back Button",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
