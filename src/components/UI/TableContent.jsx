import { Table, Button, Popconfirm, notification } from "antd";
import { useState } from "react";

const dataApi = [
  {
    key: "1",
    name: "John Brown",
    alias: "Scoffoy1",
  },
  {
    key: "2",
    name: "Jim Green",
    alias: "Scoffoy2",
  },
  {
    key: "3",
    name: "Joe Black",
    alias: "Scoffoy3",
  },
  {
    key: "4",
    name: "Jim Red",
    alias: "Scoffoy4",
  },
];
const onChange = (pagination, filters, sorter, extra) => {
  console.log("params", pagination, filters, sorter, extra);
};
const TableContent = () => {
  const [api, contextHolder] = notification.useNotification();
  const [data, setData] = useState(dataApi);
  const handleDelete = (key) => {
    const newData = data.filter((item) => item.key !== key);
    setData(newData);
    api.success({
      message: "Deleted Successfully",
      description: `Record ${key} Archive`,
    });
  };
  const columns = [
    {
      title: "Project Name",
      dataIndex: "name",
      sorter: {
        compare: (a, b) => a.name - b.name,
        multiple: 3,
      },
    },
    {
      title: "Alias",
      dataIndex: "alias",
      sorter: {
        compare: (a, b) => a.alias - b.alias,
        multiple: 1,
      },
    },
    {
      title: "Actions",
      dataIndex: "action",
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this record?"
          okText="Yes"
          cancelText="No"
          onConfirm={() => handleDelete(record.key)}>
          <Button danger>Archive</Button>
        </Popconfirm>
      ),
    },
  ];
  return (
    <>
      {contextHolder}
      <Table columns={columns} dataSource={data} onChange={onChange} />
    </>
  );
};
export default TableContent;
