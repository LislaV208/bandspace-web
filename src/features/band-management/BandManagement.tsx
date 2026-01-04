"use client";

import { AppPage } from "@/components/layout/AppPage";
import { useBand } from "@/context/BandContext";
import { Users } from "lucide-react";
import { MembersList } from "./components/MembersList";
import { useBandDetails } from "./hooks/useBandDetails";
import { InviteMemberModal } from "./components/InviteMemberModal";

export function BandManagement() {
  const { currentBand } = useBand();
  const { details, isLoading, error } = useBandDetails(currentBand?.id);

  return (
    <AppPage
      title="Zespół"
      icon={<Users />}
      isLoading={isLoading}
      error={error}
      actions={<InviteMemberModal />}
    >
      <MembersList members={details?.members || []} />
    </AppPage>
  );
}
