DO $$ BEGIN
 ALTER TABLE "gifts" ADD CONSTRAINT "gifts_giverUserUUID_users_uuid_fk" FOREIGN KEY ("giverUserUUID") REFERENCES "users"("uuid") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
