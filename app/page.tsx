"use client";
import React from "react";
import { Table, Button } from "antd";

export default function TableQuiz() {
  const dataSource = [
    { key: "1", name: "sumanto", class: "A", score: 88 },
    { key: "2", name: "budi", class: "A", score: 76 },
    { key: "3", name: "jamal", class: "A", score: 92 },
    { key: "4", name: "David", class: "A", score: 65 },
    { key: "5", name: "anton", class: "A", score: 81 },
    { key: "6", name: "denis", class: "B", score: 70 },
    { key: "7", name: "mikey", class: "B", score: 95 },
    { key: "8", name: "Hana", class: "B", score: 84 },
    { key: "9", name: "Ian", class: "B", score: 73 },
    { key: "10", name: "debi", class: "B", score: 89 },
    { key: "11", name: "yanto", class: "C", score: 60 },
    { key: "12", name: "oliv", class: "C", score: 77 },
    { key: "13", name: "sena", class: "C", score: 91 },
    { key: "14", name: "nino", class: "C", score: 68 },
    { key: "15", name: "gevin", class: "C", score: 82 },
  ];

  const columns = [
    { title: "name", dataIndex: "name", key: "name" },
    { title: "kelas", dataIndex: "class", key: "class" },
    { 
      title: "Skor", 
      dataIndex: "score", 
      key: "score",
      sorter: (a, b) => a.score - b.score 
    },
    { 
      title: "aksi", 
      key: "action", 
      render: (_, record) => (
        <Button onClick={() => alert(`Murid: ${record.name}\nSkor: ${record.score}`)}>
          View
        </Button>
      ) 
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Table</h2>
      <Table 
        dataSource={dataSource} 
        columns={columns} 
        pagination={{ pageSize: 5 }} 
        bordered 
      />
    </div>
  );
}
