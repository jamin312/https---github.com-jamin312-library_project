// 각 테이블 별로 실행한 SQL문을 별도 파일로 작성 => 관리하기 편함
const books = require("./sqls/books.js");

module.exports = {
  // 펼침 연산자를 사용 안 하면 중복 객체 생성의 우려가 있음 => 많이 사용함
  // 펼침연산자(spread operator, ...)을 활용해 객체의 필드를 다른 객체로 쉽게 복사
  ...books,
};
