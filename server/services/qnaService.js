import {
  findUserByEmail,
  createUserInDB,
} from "../repositories/userRepository.js";

import {
  createQna_Repo,
  findQna_Repo,
  updateQna_Repo,
  deleteQna_Repo,
} from "../repositories/qnaRepository.js";

export async function createQna_S(qnaData) {
  if (!qnaData.question) {
    throw new Error(
      "Invalid request format. Should contain at least question field"
    );
  }

  if (qnaData.email) {
    const user = await findUserByEmail(qnaData.email);
    if (!user) {
      await createUserInDB({ email: qnaData.email });
    }
  }

  // Month, Year, and question is must
  const qnaFields = {
    ...(qnaData.firstname && { firstname: qnaData.firstname }),
    ...(qnaData.lastname && { lastname: qnaData.lastname }),
    question: qnaData.question,
    ...(qnaData.country && { country: qnaData.country }),
    ...(qnaData.city && { city: qnaData.city }),
    ...(qnaData.email && { email: qnaData.email }),
  };
  const qna = await createQna_Repo(qnaFields);
  return qna._id;
}

export async function getQnas_S(requestBody) {
  const { isAnswered, month, year } = requestBody;
  return await findQna_Repo(isAnswered, month, year);
}

export async function updateQna_S(id, answer) {
  if (!answer || typeof answer !== "string") {
    throw new ValidationError("Answer is required and must be a string");
  }

  const updatedQna = await updateQna_Repo(id, {
    answer,
    isAnswered: true,
  });

  if (!updatedQna) {
    throw new NotFoundError("QnA not found");
  }

  return updatedQna;
}

export async function deleteQna_S(id) {
  const deletedQna = await deleteQna_Repo(id);

  if (!deletedQna) {
    throw new NotFoundError("QnA not found");
  }

  return deletedQna;
}
