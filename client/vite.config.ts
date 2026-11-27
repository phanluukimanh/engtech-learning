// =============================================================================
// ENGTECH LEARNING - CẤU HÌNH FRONTEND CLIENT (VITE + REACTJS)
// Tệp: client/vite.config.ts
// Sinh viên thực hiện: Phan Lưu Kim Anh
// Mô tả: Kết nối từ tầng giao diện Client (cổng 5173) sang tầng Backend Server
//        Node.js/Express REST API (cổng 3001) theo kiến trúc Client–Server.
// =============================================================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
});
