"use client";

import { Breadcrumb, Button, Card } from "antd";
import { useRouter } from "next/navigation";

export default function StudentDetail({ params }) {
  const router = useRouter();
  const { id } = params;

  const student = {
    id,
    name: id == 1 ? "MAkan" : id == 2 ? "Oke" : "Nando",
    major: id == 1 ? "RPL" : id == 2 ? "TKJ" : "DKV",
  };

  return (
    <div className="container">

      <Breadcrumb
        items={[
          { title: "Home", href: "/" },
          { title: "Students", href: "/students" },
          { title: "Detail" },
        ]}
        style={{ marginBottom: 20 }}
      />

      <Button type="default" onClick={() => router.back()} style={{ marginBottom: 20 }}>
        Back
      </Button>

      <Card title="Student Detail">
        <p><b>ID:</b> {student.id}</p>
        <p><b>Name:</b> {student.name}</p>
        <p><b>Major:</b> {student.major}</p>
      </Card>
    </div>
  );
}
