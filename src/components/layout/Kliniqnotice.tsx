const emergencyNoticeText = {
  title: "Kliniq is not for emergencies.",
  message: "In an emergency, go to the nearest hospital.",
};

export function KliniqNotice() {
  return (
    <div>
      <p className="flex w-full max-w-[560px] justify-center rounded bg-[#EBD2D2] p-2 text-[#9B1C1C]">
        <strong>{emergencyNoticeText.title}</strong>{" "}
        {emergencyNoticeText.message}
      </p>
    </div>
  );
}
