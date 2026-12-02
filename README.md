# PyStart — 컴퓨팅적사고와 코딩기초 파이썬 학습 웹앱

## 실행
- `index.html`을 더블클릭하면 브라우저에서 바로 열립니다 (빌드·설치 불필요).
- 파이썬 실행 엔진(Pyodide)을 CDN에서 받으므로 **인터넷 연결**이 필요합니다. 처음 한 번 10초 정도 걸립니다.

## 학생에게 배포
폴더 전체를 정적 호스팅에 올리면 됩니다: GitHub Pages, Netlify, Vercel(드래그&드롭) 등.
학습 기록은 각 학생 브라우저(localStorage)에 저장되며, 학습 리포트에서 인쇄/PDF 저장·JSON 내보내기가 가능합니다.

## 구성
```
index.html          화면 틀
css/style.css       디자인
js/py.js            브라우저 파이썬 실행 (Web Worker, 8초 시간제한)
js/app.js           화면·라우팅·채점·진도 저장
data/chN.js         장별 내용 (개념 sections / 객관식 quiz / 출력예측 predict / 코딩 coding)
data/en/chN.js      영어판 (구조·문제 번호·코딩 id가 한국어판과 같아야 함)
js/i18n.js          한국어↔English 화면 문구 사전과 언어 전환
tools/check.js      내용 검증: node tools/check.js
```

## 문제 추가·수정
`data/chN.js`를 편집한 뒤 `node tools/check.js`를 실행하세요. 코딩 문제 모범답안이 모든 테스트를 통과하는지,
출력예측 정답과 예제의 교재 실행결과가 실제 파이썬 실행 결과와 같은지 자동으로 확인합니다.
새 장을 추가하려면 `data/ch10.js`를 만들고 `index.html` 하단에 `<script src="data/ch10.js"></script>`를 추가합니다.

## 영어판
상단 🌐 버튼으로 한국어/English를 전환합니다. 한국어판 내용을 고치면 `data/en/chN.js`도 같이 고친 뒤 `node tools/check.js`로 두 판의 구조가 같은지 확인하세요.
