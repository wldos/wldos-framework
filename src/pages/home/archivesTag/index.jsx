import React from 'react';
import Archives from "@/pages/home/components/Archives";

const ArchivesTag = (props) => {
  const {
    match: {url, params: {contentType, slugTag}}
  } = props;

  return (
    contentType &&
    <Archives
      count={16}
      url={url}
      pageName="product"
      contentType={contentType}
      slugTerm={slugTag}
    />
  );
};

export default ArchivesTag;