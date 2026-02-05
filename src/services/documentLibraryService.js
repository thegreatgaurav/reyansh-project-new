import sheetService from './sheetService';
import config from '../config/config';

class DocumentLibraryService {
  constructor() {
    this.sheetName = 'DocumentLibrary';
  }

  /* ===============================
     🔒 NO SHEET CREATION HERE
     =============================== */

  generateId(prefix = 'doc') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }

  normalizePath(path) {
    if (!path) return '/';
    let p = String(path).trim().replace(/\\/g, '/');
    p = p.replace(/\/+/g, '/');
    if (!p.startsWith('/')) p = '/' + p;
    if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
    return p;
  }

  normalizeParentPath(parentPath) {
    return this.normalizePath(parentPath || '/');
  }

  async getRowIndexById(id) {
    const rows = await sheetService.getSheetData(this.sheetName);
    const index = rows.findIndex(r => r.id === id);
    return index === -1 ? null : index + 2;
  }
