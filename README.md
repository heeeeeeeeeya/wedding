# 김기표 ♥ 이세희 청첩장

모바일 청첩장 정적 사이트.

## 로컬에서 보기
`index.html`을 브라우저로 그냥 열거나, 더블클릭하면 됩니다.
사진은 `images/hero.jpg` 경로에 넣어주세요.

## GitHub Pages 배포
1. GitHub에 새 저장소 생성 (예: `wedding`)
2. 이 폴더를 그대로 push
   ```bash
   cd ~/wedding-invitation
   git init
   git add .
   git commit -m "Initial wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/wedding.git
   git push -u origin main
   ```
3. GitHub 저장소 → **Settings → Pages**
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)`
   - Save
4. 1~2분 후 `https://<USERNAME>.github.io/wedding/` 로 접속

## 사진 교체
`images/hero.jpg` 파일만 교체하면 끝. 4:5 비율 권장.
