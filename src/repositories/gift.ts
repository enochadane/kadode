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
    createGiftData: Partial<Gift[]> | any
  ): Promise<Partial<Gift> | any> {
    const giftRepository = new GiftRepository();
    const giftsWithUUID = createGiftData.map((giftData: Gift) => {
      const giftUUID = uuidv4();
      return {
        uuid: giftUUID,
        ...giftData,
      };
    });

    const gift = await giftRepository.db.insert(gifts).values(giftsWithUUID);

    createGiftData.map(async (giftData: any) => {
      await sendKadodeMail({
        senderName: giftData.senderName,
        message: giftData.message,
        gcClaimCode: giftData.claimCode,
        receiverEmail: giftData.receiverEmail,
      });
    });

    return gift;
  }
}

export default GiftRepository;
