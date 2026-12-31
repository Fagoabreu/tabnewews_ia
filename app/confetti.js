"use client";

import dynamic from "next/dynamic";

// O confete depende do tamanho da janela, por isso só é renderizado no navegador
export default dynamic(() => import("react-confetti"), { ssr: false });
