import React from 'react';
import Products from "@/pages/home/components/Product";

const ProductCategory = (props) => {
  const {
    match: {params: {industryType, slugCategory}, url}
  } = props;

  return (
    industryType &&
    <Products
      url={url}
      industryType={industryType}
      slugTerm={slugCategory}
    />
  );
};

export default ProductCategory;