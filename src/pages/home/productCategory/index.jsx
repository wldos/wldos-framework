import React from 'react';
import Products from "@/pages/home/components/Product";

const ProductCategory = (props) => {
  const {
    match: {params: {contentType, slugCategory}, url}
  } = props;

  return (
    contentType &&
    <Products
      url={url}
      contentType={contentType}
      slugTerm={slugCategory}
    />
  );
};

export default ProductCategory;