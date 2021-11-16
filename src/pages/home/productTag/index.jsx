import React from 'react';
import Products from "@/pages/home/components/Product";

const ProductTag = (props) => {
  const {
    match: {params: {contentType, slugTag}, url}
  } = props;

  return (
    contentType &&
    <Products
      url={url}
      contentType={contentType}
      slugTerm={slugTag}
    />
  );
};

export default ProductTag;