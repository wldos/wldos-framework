import React from "react";
import {Card, List, Typography} from "antd";
import {Link} from "umi";
import moment from "moment";
import AvatarList from "@/components/AvatarList";
import styles from './style.less';

const {Paragraph} = Typography;

const SideCar = ({listSide}) => listSide && (
  <List
    rowKey="id"
    grid={{
      gutter: 24, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1,
    }}
    dataSource={listSide}
    renderItem={({cover, id, members, postTitle, subTitle, updateTime}) => (
      <List.Item>
        <Link to={`/product-${id}.html`}>
          <Card className={styles.card} hoverable
                cover={<img alt={postTitle} src={cover}/>}>
            <Card.Meta
              title={postTitle}
              description={
                <Paragraph
                  ellipsis={{
                    rows: 2,
                  }}
                >
                  {subTitle}
                </Paragraph>
              }
            />
            <div className={styles.cardItemContent}>
              <span>{moment(updateTime).fromNow()}</span>
              <div className={styles.avatarList}>
                <AvatarList size="small">
                  {members.map((member, i) => (
                    <AvatarList.Item
                      key={`${id}-${i}`}
                      src={member.avatar}
                      tips={member.name}
                    />
                  ))}
                </AvatarList>
              </div>
            </div>
          </Card>
        </Link>
      </List.Item>
    )}
  />
);

export default SideCar;