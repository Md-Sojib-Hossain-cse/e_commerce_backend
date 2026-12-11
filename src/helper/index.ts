import { v2 as cloudinary } from "cloudinary";

export const toBoolean = (value: boolean | string | undefined): boolean => {
  return value === true || value === "true";
};

export const uploadImagesSafely = async <T>(
  tasks: (() => Promise<T>)[],
): Promise<T[]> => {
  const results = await Promise.allSettled(tasks.map((task) => task()));

  const failedResult = results.find((result) => result.status === "rejected");

  if (failedResult?.status === "rejected") {
    throw failedResult.reason;
  }

  return results.map((result) => {
    if (result.status === "fulfilled") {
      return result.value;
    }

    throw new Error("Unexpected upload result");
  });
};

export const deleteCloudinaryAssets = async (
  publicIds: string[],
): Promise<void> => {
  const uniquePublicIds = [...new Set(publicIds)].filter(
    (id) => id.trim().length > 0,
  );

  if (!uniquePublicIds.length) return;

  const results = await Promise.allSettled(
    uniquePublicIds.map((publicId) =>
      cloudinary.uploader.destroy(publicId, {
        resource_type: "image",
        invalidate: true,
      }),
    ),
  );

  const failedDeletions = results
    .map((result, index) => ({
      result,
      publicId: uniquePublicIds[index],
    }))
    .filter(({ result }) => result.status === "rejected");

  if (failedDeletions.length) {
    console.error(
      "Failed to delete Cloudinary assets:",
      failedDeletions.map(({ publicId, result }) => ({
        publicId,
        reason: result.status === "rejected" ? result.reason : undefined,
      })),
    );
  }
};
