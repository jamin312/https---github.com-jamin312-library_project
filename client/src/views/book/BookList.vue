<template>
  <div class="container">
    <table class="table table-hover">
      <caption>
        total :
        {{
          count
        }}
      </caption>
      <thead>
        <tr>
          <th>No.</th>
          <th>도서명</th>
          <th>저자</th>
          <th>출판사</th>
          <th>출판일수</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="book in bookList"
          :key="book.no"
          @click="goToDetail(book.no)"
        >
          <td>{{ book.no }}</td>
          <td>{{ book.name }}</td>
          <td>{{ book.writer }}</td>
          <td>{{ book.publisher }}</td>
          <td>
            {{ useDates.dateFormat(book.publication_date, "yyyy-MM-dd") }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<!-- setup은 script를 전부 내보냄 -->
<script setup>
import axios from "axios";
import { onBeforeMount, shallowRef, computed } from "vue";
import useDates from "@/utils/useDates.js";

// 1) 데이터가 필요
const bookList = shallowRef([]); // <- 반응형 객체 / reactive()를 먼저 선언하면 값이 바뀌지 않음

const count = computed(() => {
  return bookList.value.length;
});

// VueRouter 사용
import { useRouter } from "vue-router";
const router = useRouter();
const goToDetail = (bookNo) => {
  router.push({ name: "bookInfo", params: { bno: bookNo } });
  // 쿼리 형태로 보내면 있어도 되고 없어도 되는 유동적인
};

// 2) Server로부터 데이터 가져오기 => axios API
const getBookList = async () => {
  let result = await axios.get("/api/books").catch((err) => console.log(err));
  // axios 응답 스키마 검색해서 알아보기
  bookList.value = result.data;
};

// 3) 컴포넌트가 화면에 보여지기 직전에 Server로부터 데이터를 가져오기
onBeforeMount(() => {
  getBookList();
});
</script>

<style scoped>
table * {
  text-align: center;
}
</style>
