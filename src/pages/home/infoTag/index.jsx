import React from 'react';
import Info from "@/pages/home/components/Info";

const InfoTag = (props) => {
  const {
    match: {url, params: {contentType, slugTag}}
  } = props;

  return (
    contentType &&
    <Info
      count={16}
      url={url}
      pageName="info"
      contentType={contentType}
      slugTerm={slugTag}
    />
  );
};

export default InfoTag;