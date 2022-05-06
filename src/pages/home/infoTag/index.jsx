import React from 'react';
import Info from "@/pages/home/components/Info";

const InfoTag = (props) => {
  const {
    match: {url, params: {contentType, slugTag, page}}
  } = props;

  return (
    contentType &&
    <Info
      count={8}
      url={url.indexOf("/page/") > -1 ? url.substring(0, url.indexOf("/page/")) : url}
      pageUrl={url}
      page={page}
      pageName="info"
      contentType={contentType}
      slugTerm={slugTag}
    />
  );
};

export default InfoTag;