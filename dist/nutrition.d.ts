export type ActivityLevel = "sedentary" | "lightly_active" | "moderately_active" | "very_active" | "extra_active";
export type Gender = "male" | "female" | "other";
export type WeightGoal = "lose" | "maintain" | "gain";
export type HeightUnit = "cm" | "ft";
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";
export type FoodUnit = "gram" | "ml" | "portion" | "custom" | "g" | "kg" | "l" | "unit";
export declare enum WeightUnit {
    KG = "kg",
    LBS = "lbs"
}
export interface UserAnthropometrics {
    weight: number;
    height: number;
    age: number;
    gender: Gender;
    activityLevel: ActivityLevel;
}
export interface UserGoals {
    weightGoal: WeightGoal;
    targetWeight: number;
    weeklyWeightChange: number;
}
export interface UserMacroGoals {
    dailyCalories: number;
    protein: number;
    carbs: number;
    fat: number;
}
export interface UserPreferences {
    weightUnit: WeightUnit;
    heightUnit: HeightUnit;
}
export interface CreateUserNutritionProfileRequest {
    userId: string;
    anthropometrics: UserAnthropometrics;
    goals: UserGoals;
    macroGoals: UserMacroGoals;
    preferences: UserPreferences;
}
export interface UpdateUserNutritionProfileRequest {
    anthropometrics?: UserAnthropometrics;
    goals?: UserGoals;
    macroGoals?: UserMacroGoals;
    preferences?: UserPreferences;
}
export interface UpdateMacroGoalsRequest {
    dailyCalories: number;
    protein: number;
    carbs: number;
    fat: number;
}
export interface UserNutritionProfileResponse {
    id: string;
    userId: string;
    anthropometrics: UserAnthropometrics;
    goals: UserGoals;
    macroGoals: UserMacroGoals;
    preferences: UserPreferences;
    createdAt: string | Date;
    updatedAt: string | Date;
}
export interface CreateFoodEntryRequest {
    userId: string;
    productCode: string;
    productName: string;
    productImage?: string;
    date: string;
    mealType: MealType;
    quantity: number;
    unit: FoodUnit;
    customUnitName?: string;
    customUnitGrams?: number;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    sugar?: number;
    fiber?: number;
    sodium?: number;
}
export interface UpdateFoodEntryRequest {
    userId?: string;
    quantity?: number;
    unit?: FoodUnit;
    customUnitName?: string;
    customUnitGrams?: number;
    mealType?: MealType;
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
    sugar?: number;
    fiber?: number;
    sodium?: number;
}
export interface FoodEntryResponse {
    id: string;
    userId: string;
    productCode: string;
    productName: string;
    productImage?: string;
    date: string;
    mealType: MealType;
    quantity: number;
    unit: FoodUnit;
    customUnitName?: string;
    customUnitGrams?: number;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    sugar?: number;
    fiber?: number;
    sodium?: number;
    createdAt: string | Date;
}
export interface DailyNutritionSummary {
    date: string;
    entries: FoodEntryResponse[];
    totals: {
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
        sugar: number;
        fiber: number;
        sodium: number;
    };
    goals: {
        dailyCalories: number;
        protein: number;
        carbs: number;
        fat: number;
    };
    hasProfile: boolean;
}
export interface ChatMessage {
    role: "user" | "assistant" | "system";
    content: string;
}
export interface ChatRequest {
    text: string;
    history?: ChatMessage[];
    userId?: string;
}
export type ChatProposedActionType = "add_diary_entries";
/** Which plan days should receive a proposed food. */
export type ChatPlanDaysTarget = number[] | "training" | "rest" | "all";
export interface ChatDiaryFoodItem {
    name: string;
    mealType?: MealType;
    quantity?: number;
    unit?: string;
    calories?: number | null;
    proteins?: number | null;
    carbs?: number | null;
    fats?: number | null;
    servingSize?: number | null;
    /** Days in the active nutrition plan where this food fits (AI-chosen). */
    planDays?: ChatPlanDaysTarget;
}
export interface ChatProposedAction {
    type: ChatProposedActionType;
    foods: ChatDiaryFoodItem[];
}
export interface ChatResponse {
    reply: string;
    provider: string;
    model: string;
    proposedActions?: ChatProposedAction[];
}
export interface RecognizeFoodResponse {
    name: string;
    calories?: number | null;
    proteins?: number | null;
    carbs?: number | null;
    fats?: number | null;
    servingSize?: number | null;
}
export interface MealProduct {
    productCode: string;
    productName: string;
    quantity: number;
    unit: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    sugar?: number | null;
    fiber?: number | null;
    sodium?: number | null;
    isCustom?: boolean;
    /** Snapshot of product thumbnail for meal editing / display */
    productImage?: string | null;
}
export interface CreateCustomProductRequest {
    userId: string;
    name: string;
    description?: string;
    image?: string;
    brand?: string;
    caloriesPer100: number;
    proteinPer100: number;
    carbsPer100: number;
    fatPer100: number;
    fiberPer100?: number;
    sugarPer100?: number;
    sodiumPer100?: number;
    servingSize?: number;
    servingUnit?: string;
    barcode?: string;
}
export interface UpdateCustomProductRequest {
    userId?: string;
    name?: string;
    description?: string;
    image?: string;
    brand?: string;
    caloriesPer100?: number;
    proteinPer100?: number;
    carbsPer100?: number;
    fatPer100?: number;
    fiberPer100?: number;
    sugarPer100?: number;
    sodiumPer100?: number;
    servingSize?: number;
    servingUnit?: string;
    barcode?: string;
}
export interface CustomProductResponse extends CreateCustomProductRequest {
    id: string;
    createdAt: string | Date;
    updatedAt: string | Date;
}
export interface CreateCustomMealRequest {
    userId: string;
    name: string;
    description?: string;
    /** User photo (data URL / remote). Omit for auto collage. Null clears on update. */
    image?: string | null;
    /** user = keep/upload photo; auto = server builds product collage */
    imageKind?: "user" | "auto";
    products: MealProduct[];
}
export interface UpdateCustomMealRequest {
    userId?: string;
    name?: string;
    description?: string;
    /** User photo (data URL / remote). Null clears and triggers collage when imageKind=auto. */
    image?: string | null;
    /** user = keep/upload photo; auto = server builds product collage */
    imageKind?: "user" | "auto";
    products?: MealProduct[];
}
export interface CustomMealResponse {
    id: string;
    userId: string;
    name: string;
    description?: string;
    image?: string;
    /** How meal.image was produced. Null = legacy row. */
    imageSource?: "user" | "collage" | null;
    products: MealProduct[];
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFat: number;
    totalSugar?: number | null;
    totalFiber?: number | null;
    totalSodium?: number | null;
    createdAt: string | Date;
    updatedAt: string | Date;
}
/** List payload without nested products JSON. */
export interface CustomMealListItem {
    id: string;
    userId: string;
    name: string;
    description?: string;
    image?: string;
    imageSource?: "user" | "collage" | null;
    productCount: number;
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFat: number;
    totalSugar?: number | null;
    totalFiber?: number | null;
    totalSodium?: number | null;
    createdAt: string | Date;
    updatedAt: string | Date;
}
export interface FavoriteProductResponse {
    id: string;
    userId: string;
    productCode: string;
    productName: string;
    productImage?: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    createdAt: string | Date;
}
export interface ShoppingListItem {
    id: string;
    userId: string;
    productCode: string;
    productName: string;
    productImage?: string;
    quantity: number;
    unit: FoodUnit;
    customUnitName?: string;
    customUnitGrams?: number;
    purchased: boolean;
    createdAt: string | Date;
    updatedAt?: string | Date;
}
export interface MappedNutrient {
    label: string;
    value: number | string | undefined | null;
}
/** Household / package / unit measure for logging quantity (VirtuaFood-style). */
export type ProductServingKind = "household" | "gram" | "ml" | "package";
export interface ProductServingMeasure {
    id: string;
    /** Display label, e.g. "1 medium (118 g)". */
    label: string;
    /** Gram weight of one unit of this measure. */
    grams: number;
    kind: ProductServingKind;
}
export interface MappedProduct {
    code: string;
    name: string;
    brand: string | null;
    image: string | null;
    categories: string | null;
    nutritionGrade: string | null;
    servingSize?: string | null;
    /** USDA FoodData Central id when known. */
    fdcId?: number | null;
    /** Available logging measures (household, package, g, ml). */
    servings?: ProductServingMeasure[];
    grams: number;
    calories: number;
    carbohydrates: number;
    protein: number;
    fat: number;
    fiber: number | null;
    sugar: number | null;
    sodium: number | null;
    saturatedFat?: number | null;
    others: MappedNutrient[];
}
export type NutritionPlanStatus = "draft" | "active" | "archived";
export interface NutritionPlanMacroTotals {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}
export interface NutritionPlanFoodItem {
    name: string;
    quantity: number;
    unit: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    notes?: string;
}
export interface NutritionPlanMeal {
    mealType: MealType;
    name: string;
    foods: NutritionPlanFoodItem[];
    totals: NutritionPlanMacroTotals;
    instructions?: string;
}
export interface NutritionPlanDay {
    dayIndex: number;
    label: string;
    isTrainingDay: boolean;
    meals: NutritionPlanMeal[];
    dailyTotals: NutritionPlanMacroTotals;
}
export interface NutritionPlanMacroSnapshot {
    dailyCalories: number;
    protein: number;
    carbs: number;
    fat: number;
}
export interface NutritionPlanAiPreferences {
    dietaryRestrictions?: string;
    excludedFoods?: string;
    additionalNotes?: string;
}
export interface NutritionPlanAiMetadata {
    provider: "gemini" | "groq";
    model: string;
    generatedAt: string;
    promptVersion: string;
    preferences?: NutritionPlanAiPreferences;
}
export interface NutritionPlanData {
    version: 1;
    dailyTargets: NutritionPlanMacroTotals;
    days: NutritionPlanDay[];
    ai?: NutritionPlanAiMetadata;
}
export interface GenerateNutritionPlanRequest {
    userId: string;
    durationDays?: number;
    name?: string;
    preferences?: {
        dietaryRestrictions?: string;
        excludedFoods?: string;
        additionalNotes?: string;
    };
}
export interface CreateNutritionPlanRequest {
    userId: string;
    name: string;
    description?: string;
    status?: NutritionPlanStatus;
    durationDays: number;
    planData: NutritionPlanData;
    macroSnapshot?: NutritionPlanMacroSnapshot;
}
export interface UpdateNutritionPlanRequest {
    userId?: string;
    name?: string;
    description?: string;
    status?: NutritionPlanStatus;
    durationDays?: number;
    planData?: NutritionPlanData;
}
export interface NutritionPlanResponse {
    id: string;
    userId: string;
    name: string;
    description?: string;
    status: NutritionPlanStatus;
    durationDays: number;
    planData: NutritionPlanData;
    macroSnapshot: NutritionPlanMacroSnapshot | null;
    avgDailyCalories: number;
    avgDailyProtein: number;
    avgDailyCarbs: number;
    avgDailyFat: number;
    createdAt: string | Date;
    updatedAt: string | Date;
}
/** List payload without full planData days/meals. */
export interface NutritionPlanListItem {
    id: string;
    userId: string;
    name: string;
    description?: string;
    status: NutritionPlanStatus;
    durationDays: number;
    macroSnapshot: NutritionPlanMacroSnapshot | null;
    avgDailyCalories: number;
    avgDailyProtein: number;
    avgDailyCarbs: number;
    avgDailyFat: number;
    createdAt: string | Date;
    updatedAt: string | Date;
}
export type UserNutritionProfileResponseDto = UserNutritionProfileResponse;
export type CreateUserNutritionProfileDto = CreateUserNutritionProfileRequest;
export type UpdateUserNutritionProfileDto = UpdateUserNutritionProfileRequest;
export type UpdateMacroGoalsDto = UpdateMacroGoalsRequest;
export type CreateFoodEntryDto = CreateFoodEntryRequest;
export type UpdateFoodEntryDto = UpdateFoodEntryRequest;
export type FoodEntryResponseDto = FoodEntryResponse;
export type DailyNutritionSummaryDto = DailyNutritionSummary;
export type ChatMessageDto = ChatMessage;
export type ChatRequestDto = ChatRequest;
export type ChatResponseDto = ChatResponse;
export type RecognizeFoodResponseDto = RecognizeFoodResponse;
export type MealProductDto = MealProduct;
export type CreateCustomProductDto = CreateCustomProductRequest;
export type UpdateCustomProductDto = UpdateCustomProductRequest;
export type CustomProductResponseDto = CustomProductResponse;
export type CreateCustomMealDto = CreateCustomMealRequest;
export type UpdateCustomMealDto = UpdateCustomMealRequest;
export type CustomMealResponseDto = CustomMealResponse;
export type CustomMealListItemDto = CustomMealListItem;
export type FavoriteProductResponseDto = FavoriteProductResponse;
export type ShoppingListItemResponseDto = ShoppingListItem;
export type MappedProductDto = MappedProduct;
export type NutritionPlanStatusDto = NutritionPlanStatus;
export type NutritionPlanDataDto = NutritionPlanData;
export type NutritionPlanResponseDto = NutritionPlanResponse;
export type NutritionPlanListItemDto = NutritionPlanListItem;
export type GenerateNutritionPlanRequestDto = GenerateNutritionPlanRequest;
export type CreateNutritionPlanDto = CreateNutritionPlanRequest;
export type UpdateNutritionPlanDto = UpdateNutritionPlanRequest;
//# sourceMappingURL=nutrition.d.ts.map