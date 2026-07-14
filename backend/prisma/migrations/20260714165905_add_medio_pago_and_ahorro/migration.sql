-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Ingreso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fecha" DATETIME NOT NULL,
    "descripcion" TEXT NOT NULL,
    "monto" REAL NOT NULL,
    "categoria" TEXT NOT NULL,
    "observacion" TEXT,
    "medioPago" TEXT NOT NULL DEFAULT 'virtual',
    "diezPorCientoGuardado" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Ingreso" ("categoria", "createdAt", "descripcion", "fecha", "id", "monto", "observacion", "updatedAt") SELECT "categoria", "createdAt", "descripcion", "fecha", "id", "monto", "observacion", "updatedAt" FROM "Ingreso";
DROP TABLE "Ingreso";
ALTER TABLE "new_Ingreso" RENAME TO "Ingreso";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
