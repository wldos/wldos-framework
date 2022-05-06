import React from 'react';
import Archives from "@/pages/home/components/Archives";

const ArchivesCategory = (props) => {
  const {
    match: {url, params: {contentType, slugCategory, page}}
  } = props;

  return (
    contentType &&
    <Archives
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

export default ArchivesCategory;