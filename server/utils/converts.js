// 특정 서비스에 종속되지 않는 기능의 경우 별도 파일로 관리

// 자바 스크립트의 장점: 데이터 타입이 유연하다.
// 데이터 타입 변환 : 객체 -> 배열
const convertObjToAry = (target, selected) => {
  // target   : 값을 들고 있는 객체
  // selected : 배열로 변환할 때 가져올 객체의 필드명들을 가짐
  let aray = [];
  for (let fieldName of selected) {
    // Object['필드명'] or Object[변수]: 대괄호표기법을 활용해 변수로 필드명을 전달
    // 자바 스크립트에서 객체는 [] 표기법 사용 => 동적으로 제어할 때 ex) mariadb[name]
    // 점표기법 => mariadb.name => 고정적
    let fieldVal = target[fieldName];
    aray.push(fieldVal);
  }
  return aray;
};

module.exports = {
  convertObjToAry,
};
