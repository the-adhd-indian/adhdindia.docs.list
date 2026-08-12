// src/services/experts/createExpert.ts

import * as ExpertRepository from "@/repositories/expert.repository";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function createExpert(body: any) {
  await requirePermission(
    Permissions.DOCTOR_SUBMIT
  );

  const { data, error } =
    await ExpertRepository.createExpert(body);

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
    message: "Expert created successfully.",
    expert: data,
  };
}