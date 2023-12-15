export const transformGiftData = (name: any, user: any, parsedData: any) => {
  if (!user || !parsedData) {
    return [];
  }

  const transformedGiftData = parsedData.receiverInfo.map((receiver: any) => ({
    giverUserUUID: user.uuid,
    receiverName: receiver.name,
    receiverEmail: receiver.email,
    occasion: receiver.occasion,
    amount: parsedData.budget,
    message: parsedData.personalMessage,
    senderName: name || user.email,
  }));

  return transformedGiftData;
};
