import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

import { dbConnection } from "@/db";
import { gifts } from "@/db/models/gifts";
import { Gift } from "@/types/gift";
import { sendKadodeMail } from "@/utils/sendMail";

class GiftRepository {
  private db = dbConnection.db;

  constructor(giftUUID?: string) {
    if (giftUUID) {
    }
  }

  static async create(
    createData: Partial<Gift> | any
  ): Promise<Partial<Gift> | any> {
    const giftUUID = uuidv4();
    const giftRepository = new GiftRepository(giftUUID);
    const giftData = { uuid: giftUUID, ...createData };
    const gift = await giftRepository.db.insert(gifts).values(giftData);

    await sendKadodeMail({
      senderName: createData.senderName,
      message: createData.message,
      giftCardLink: "#",
      receiverEmail: createData.receiverEmail,
    });

    return gift;
  }
}

export default GiftRepository;
