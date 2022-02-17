import React from 'react';
import Info from "@/pages/home/components/Info";

const ProductTag = (props) => {
  const {
    match: {params: {contentType, slugTag}}
  } = props;

  return (
    contentType &&
    <Info
      url={`/info/${contentType}/tag/${slugTag}`}
      contentType={contentType}
      slugTerm={slugTag}
      postType="book"
    />
  );
};

export default ProductTag;