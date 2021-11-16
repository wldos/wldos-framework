import React from 'react';
import Archives from "@/pages/home/components/Archives";

const ArchivesCategory = (props) => {
  const {
    match: {url, params: {contentType, slugCategory}}
  } = props;

  return (
    contentType &&
    <Archives
      count={16}
      url={url}
      pageName="product"
      contentType={contentType}
      slugTerm={slugCategory}
    />
  );
};

export default ArchivesCategory;