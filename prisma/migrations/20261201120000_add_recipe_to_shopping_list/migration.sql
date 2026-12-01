-- DropIndex
DROP INDEX "ShoppingListItem_userId_ingredientId_key";

-- AlterTable
ALTER TABLE "ShoppingListItem" ADD COLUMN     "recipeId" TEXT;

-- CreateIndex
CREATE INDEX "ShoppingListItem_recipeId_idx" ON "ShoppingListItem"("recipeId");

-- CreateIndex
CREATE UNIQUE INDEX "ShoppingListItem_userId_recipeId_ingredientId_key" ON "ShoppingListItem"("userId", "recipeId", "ingredientId");

-- AddForeignKey
ALTER TABLE "ShoppingListItem" ADD CONSTRAINT "ShoppingListItem_recipeId_fkey" FOREIGN KEY ("recipeId") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

