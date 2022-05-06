import React from 'react';
import Info from "@/pages/home/components/Info";

const InfoCategory = (props) => {
  const {
    match: {url, params: {contentType, slugCategory, page}}
  } = props;

  return (
    contentType &&
    <Info
      count={8}
      url={url.indexOf("/page/") > -1 ? url.substring(0, url.indexOf("/page/")) : url}
      pageUrl={url}
      page={page}
      pageName="product"
      contentType={contentType}
      slugTerm={slugCategory}
    />
  );
};

export default InfoCategory;