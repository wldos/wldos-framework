import React from 'react';
import Products from "@/pages/home/components/Product";
// @todo 需要考虑在多域的情况下，域间数据如何逻辑隔离！！！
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