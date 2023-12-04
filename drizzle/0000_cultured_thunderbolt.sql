CREATE TABLE IF NOT EXISTS "gifts" (
	"uuid" varchar(256) PRIMARY KEY NOT NULL,
	"giverUserUUID" varchar(256),
	"receiverName" text NOT NULL,
	"receiverEmail" text NOT NULL,
	"occasion" text NOT NULL,
	"amount" text NOT NULL,
	"message" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users" (
	"uuid" varchar(256) PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
