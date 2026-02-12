import React from "react";
import "./loading.css";
function Loading() {
  return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: "80px",flexDirection:"column" }}>
      <div class="typewriter">
        <div class="slide">
          <i></i>
        </div>
        <div class="paper"></div>
        <div class="keyboard"></div>
      </div>
      <div class="loader">
  <p class="text">
  <span class="letter letter1">L</span>
  <span class="letter letter2">o</span>
  <span class="letter letter3">a</span>
  <span class="letter letter4">d</span>
  <span class="letter letter5">i</span>
  <span class="letter letter6">n</span>
  <span class="letter letter7">g</span>
  <span class="letter letter8">.</span>
  <span class="letter letter9">.</span>
  <span class="letter letter10">.</span>
  </p>
</div>
    </div>
  );
}

export default Loading;
