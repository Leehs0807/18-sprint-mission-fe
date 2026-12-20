import {
  getArticleList,
  getArticle,
  createArticle,
  patchArticle,
  deleteArticle,
} from "./services/ArticleService.js";
import {
  getProductList,
  getProduct,
  createProduct,
  patchProduct,
  deleteProduct,
} from "./services/ProductService.js";

async function testArticleCrud() {
  try {
    const created = await createArticle({
      title: "main.js 테스트입니다",
      content: "success",
      image: "https://example.com/test.png",
    });

    console.log("Article 등록:", created);

    const single = await getArticle(created.id);
    console.log("Article 단일:", single);

    const patched = await patchArticle(created.id, {
      title: "수정된 제목입니다",
    });
    console.log("Article 수정:", patched);

    const result = await deleteArticle(created.id);
    console.log("Article 삭제:", result);

    const list = await getArticleList({ page: 1, pageSize: 5 });
    console.log("Article 목록:", list);
  } catch (error) {
    console.error("Article Error:", error.message);
  }
}

testArticleCrud();

createProduct({
  name: "테스트용입니다",
  description: "main api test",
  price: 1000,
  tags: ["테스트"],
  images: ["https://test.com/test.png"],
})
  .then((created) => {
    console.log("Product 등록:", created);
    return getProduct(created.id).then((single) => ({ created, single }));
  })
  .then(({ created, single }) => {
    console.log("Product 단일:", single);
    return patchProduct(created.id, { price: 12345 }).then((patched) => ({
      created,
      patched,
    }));
  })
  .then(({ created, patched }) => {
    console.log("Product 수정:", patched);
    return deleteProduct(created.id).then((result) => ({ result }));
  })
  .then(({ result }) => {
    console.log("Product 삭제:", result);
    return getProductList({ page: 1, pageSize: 5 });
  })
  .then((list) => {
    console.log("Product 목록:", list);
  })
  .catch((error) => {
    console.error("Product 테스트 오류:", error.message);
  });
