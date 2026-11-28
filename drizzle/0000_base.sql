CREATE TYPE "public"."payment_method" AS ENUM('cash', 'debit', 'pix');--> statement-breakpoint
CREATE TYPE "public"."responsible" AS ENUM('otto', 'luana');--> statement-breakpoint
CREATE TYPE "public"."transaction_type" AS ENUM('income', 'expense');--> statement-breakpoint
CREATE TABLE "categories" (
	"code" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"type" "transaction_type" NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"position" integer NOT NULL,
	CONSTRAINT "categories_position_unique" UNIQUE("position")
);
--> statement-breakpoint
CREATE TABLE "transactions" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "transactions_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"type" "transaction_type" NOT NULL,
	"amount_cents" integer NOT NULL,
	"date" date NOT NULL,
	"description" text NOT NULL,
	"category_code" text NOT NULL,
	"responsible" "responsible" NOT NULL,
	"payment_method" "payment_method",
	"note" text DEFAULT '' NOT NULL,
	"registered_at" timestamp with time zone NOT NULL,
	CONSTRAINT "transactions_amount_cents_positive" CHECK ("transactions"."amount_cents" > 0),
	CONSTRAINT "transactions_income_without_payment_method" CHECK ("transactions"."type" <> 'income' or "transactions"."payment_method" is null)
);
--> statement-breakpoint
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_category_code_categories_code_fk" FOREIGN KEY ("category_code") REFERENCES "public"."categories"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "transactions_date_registered_at_idx" ON "transactions" USING btree ("date","registered_at");