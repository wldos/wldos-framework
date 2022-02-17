import React from 'react';
import Info from "@/pages/home/components/Info";

const InfoCategory = (props) => {
  const {
    match: {url, params: {contentType, slugCategory}}
  } = props;

  return (
    contentType &&
    <Info
      count={16}
      url={url}
      pageName="product"
      contentType={contentType}
      slugTerm={slugCategory}
    />
  );
};

export default InfoCategory;