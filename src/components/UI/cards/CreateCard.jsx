import React, { useState } from "react";
import { Button, Modal } from "antd";
import CreateCardForm from "../CreateCardForm";
export default function CreateCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <div className="cards-container" onClick={() => setIsModalOpen(true)}>
        <div className="plus-icon">+</div>
        <div className="create-text">
          <div className="create-title">Start Here</div>
          <div className="card-txt">Create new project</div>
        </div>
      </div>
      <Modal
        title="Create new project"
        closable={true}
        open={isModalOpen}
        className="custom-modal"
        onCancel={() => setIsModalOpen(false)}
        footer={null}>
        <p>For project documentation and monitoring </p>
        <CreateCardForm />
      </Modal>
    </>
  );
}
