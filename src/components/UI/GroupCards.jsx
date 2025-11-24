import React from "react";
import CardItems from "./cards/CardItems";
import CreateCard from "./cards/CreateCard";
import { Flex } from "antd";

export default function GroupCards() {
  return (
    <div className="group-cards">
      <Flex justify="flex-start" align="center" gap="100px">
        <div className="create-card">
          <div className="title">Create</div>
          <CreateCard />
        </div>
        <div className="recent-items">
          <div className="title">Recent projects</div>
          <CardItems />
        </div>
      </Flex>
    </div>
  );
}
