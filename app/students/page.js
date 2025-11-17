"use client";

import { Table, Button } from "antd";
import { useRouter } from "next/navigation";

export default function StudentsPage() {
  const router = useRouter();

  const data = [
    { id: 1, name: "Makan", major: "RPL" },
    { id: 2, name: "Ultra", major: "TKJ" },
    { id: 3, name: "Nando", major: "DKV" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Name", dataIndex: "name" },
    { title: "Major", dataIndex: "major" },
    {
      title: "Action",
      render: (_, record) => (
        <Button type="primary" onClick={() => router.push(`/students/${record.id}`)}>
          View Detail
        </Button>
      ),
    },
  ];

  return (
    <div className="container">
      <h1>Students</h1>
      <Table columns={columns} dataSource={data} rowKey="id" />
    </div>
  );
}
