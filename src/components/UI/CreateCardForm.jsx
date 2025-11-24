import React, { useState } from "react";
import { Button, Form, Input, Checkbox } from "antd";

export default function CreateCardForm() {
  const [form] = Form.useForm();
  const [formLayout, setFormLayout] = useState("vertical");
  const onFormLayoutChange = ({ layout }) => {
    setFormLayout(layout);
  };
  return (
    <Form layout={formLayout} form={form} onValuesChange={onFormLayoutChange}>
      <Form.Item label="Project Name">
        <Input placeholder="Project Name" />
        <small>Please keep first alphabet in caps.</small>
      </Form.Item>
      <Form.Item>
        <Checkbox>
          I agree to <a href="">terms & conditions</a>
        </Checkbox>
      </Form.Item>
      <Form.Item>
        <Button type="primary">Create Project</Button>
      </Form.Item>
    </Form>
  );
}
