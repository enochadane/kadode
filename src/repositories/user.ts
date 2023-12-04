import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

import { dbConnection } from "@/db";
import { users } from "@/db/models/users";
import { User } from "@/types/user";

class UserRepository {
  private db = dbConnection.db;

  constructor(userUUID?: string) {
    if (userUUID) {
    }
  }

  static async create(
    createData: Partial<User> | any
  ): Promise<Partial<User> | any> {
    const userUUID = uuidv4();
    const userRepository = new UserRepository(userUUID);

    let userData = {
      uuid: userUUID,
      ...createData,
    };

    if (createData.password) {
      const hashedPassword = await bcrypt.hash(createData.password, 10);
      userData = {
        ...createData,
        password: hashedPassword,
      };
    }

    const user = await userRepository.db.insert(users).values(userData);

    return user;
  }

  static async getByEmail(email: string): Promise<User | any> {
    const userRepository = new UserRepository();

    const [user] = await userRepository.db
      .select()
      .from(users)
      .where(eq(users.email, email));

    return user;
  }
}

export default UserRepository;
