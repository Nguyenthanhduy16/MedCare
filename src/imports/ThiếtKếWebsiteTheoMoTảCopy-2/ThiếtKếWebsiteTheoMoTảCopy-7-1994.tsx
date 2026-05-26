import svgPaths from "./svg-ja6zbd99he";

function Text() {
  return (
    <div className="flex-[1_0_0] h-[28px] min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Lora:Bold',sans-serif] font-bold leading-[28px] left-0 text-[18px] text-white top-[-1px] whitespace-nowrap">MedCare</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/2 left-[12.5%] right-[58.33%] top-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-11.11%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 7.33333">
            <path d={svgPaths.p2faab280} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_12.5%_66.67%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-20%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 4.66667">
            <path d={svgPaths.p3d9e1c80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-[58.33%] right-[12.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-11.11%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 7.33333">
            <path d={svgPaths.p2faab280} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[66.67%_58.33%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-20%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 4.66667">
            <path d={svgPaths.p3d9e1c80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[12px] shrink-0 size-[24px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[4px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[64px] relative shrink-0 w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[106.734px] items-center pb-px px-[16px] relative size-full">
        <Text />
        <Button />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#16594a] relative rounded-[33554400px] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[8.047px] relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[14px] text-white whitespace-nowrap">QL</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[12px] text-white whitespace-nowrap">Nguyễn Minh Quản</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[10px] text-[rgba(255,255,255,0.5)] top-0 whitespace-nowrap">Quản lý phòng khám</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[31px] relative shrink-0 w-[108.219px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[12px] h-[36px] items-center relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[69px] relative shrink-0 w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[16px] px-[16px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pff0fc00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p1d76d410} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p2f091200} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p39897300} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[105.297px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.6)] top-0 whitespace-nowrap">Bảng điều khiển</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Icon1 />
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[54.641px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.6)] top-0 whitespace-nowrap">Lịch hẹn</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Icon2 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M12 13.3333V6.66667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 13.3333V2.66667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M4 13.3333V9.33333" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[54.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-white top-0 whitespace-nowrap">Báo cáo</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#16594a] h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Icon3 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p32887f80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p3694d280} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p1f197700} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p3bf3e100} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[52.844px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.6)] top-0 whitespace-nowrap">Nhân sự</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Icon4 />
          <Text4 />
        </div>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p2338cf00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p28db2b80} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[47.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.6)] top-0 whitespace-nowrap">Cài đặt</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Icon5 />
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="flex-[698_0_0] min-h-px relative w-[240px]" data-name="Navigation">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pt-[16px] px-[8px] relative size-full">
          <Button1 />
          <Button2 />
          <Button3 />
          <Button4 />
          <Button5 />
        </div>
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p12257fa0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
          <path d={svgPaths.p2c1f680} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
          <path d="M14 8H6" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[20px] relative shrink-0 w-[66.969px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[33.5px] text-[14px] text-[rgba(255,255,255,0.5)] text-center top-0 whitespace-nowrap">Đăng xuất</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Icon6 />
          <Text6 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[73px] relative shrink-0 w-[240px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[17px] px-[8px] relative size-full">
        <Button6 />
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="bg-[#1c2d2b] h-[904px] relative shrink-0 w-[240px]" data-name="Sidebar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container />
        <Container1 />
        <Navigation />
        <Container5 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[24px] left-0 text-[#1c2d2b] text-[16px] top-0 whitespace-nowrap">Báo cáo</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6c7878] text-[12px] whitespace-nowrap">Thứ Năm, 21/05/2026 · MedCare Quận 1</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[40px] relative shrink-0 w-[222.719px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading />
        <Paragraph2 />
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f4f1eb] h-[38px] left-0 rounded-[16px] top-0 w-[208px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[36px] pr-[16px] py-[8px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(28,45,43,0.5)] whitespace-nowrap">Tìm kiếm...</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[38px] left-0 top-0 w-[208px]" data-name="Container">
      <TextInput />
      <Icon7 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[8px] size-[20px] top-[8px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1c3efea0} id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p25877f40} id="Vector_2" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return <div className="absolute bg-[#d9652e] left-[22px] rounded-[33554400px] size-[8px] top-[6px]" data-name="Text" />;
}

function Button7() {
  return (
    <div className="absolute left-[220px] rounded-[16px] size-[36px] top-px" data-name="Button">
      <Icon8 />
      <Text7 />
    </div>
  );
}

function Container7() {
  return (
    <div className="flex-[1_0_0] h-[38px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container8 />
        <Button7 />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white h-[64px] relative shrink-0 w-[1311px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[784.281px] items-center pb-px px-[24px] relative size-full">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Tổng lượt khám tuần</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[188.39px] text-[#16594a] text-[24px] text-center top-0 whitespace-nowrap">397</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-0 pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[410.328px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Tổng doanh thu tuần</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[188.53px] text-[#d9652e] text-[24px] text-center top-0 whitespace-nowrap">160.9M đ</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-[426.33px] pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[410.328px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph5 />
      <Paragraph6 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Trung bình/ngày</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[188.2px] text-[#1c2d2b] text-[24px] text-center top-0 whitespace-nowrap">57 lượt</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-[852.66px] pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[410.344px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph7 />
      <Paragraph8 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[86px] relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container13 />
      <Container14 />
    </div>
  );
}

function TextInput1() {
  return (
    <div className="absolute bg-[#f4f1eb] h-[38px] left-0 rounded-[16px] top-0 w-[320px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[36px] pr-[16px] py-[8px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-[rgba(28,45,43,0.5)] whitespace-nowrap">Lọc theo ngày hoặc ghi chú...</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[11px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36bb6c80} id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[38px] left-[20px] top-[16px] w-[320px]" data-name="Container">
      <TextInput1 />
      <Icon9 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[16px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p23ad1400} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p19411800} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 10V2" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[#16594a] h-[36px] left-[1097.05px] rounded-[16px] top-[17px] w-[143.953px]" data-name="Button">
      <Icon10 />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[84.5px] text-[14px] text-center text-white top-[8px] whitespace-nowrap">{` Xuất báo cáo`}</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[71px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container17 />
      <Button8 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[34.5px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon" opacity="0.3">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute h-[16px] left-[16px] top-[12px] w-[182.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-0 text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">Ngày</p>
      <Icon11 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[64.73px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon" opacity="0.3">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute h-[16px] left-[230.75px] top-[12px] w-[206.313px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-0 text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">Lượt khám</p>
      <Icon12 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="absolute left-[62.77px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon" opacity="0.3">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute h-[16px] left-[469.06px] top-[12px] w-[247.375px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-0 text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">Doanh thu</p>
      <Icon13 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[78.22px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon" opacity="0.3">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute h-[16px] left-[748.44px] top-[12px] w-[235.875px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-0 text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">Chi phí vật tư</p>
      <Icon14 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[47.17px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon" opacity="0.3">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute h-[16px] left-[1016.31px] top-[12px] w-[228.688px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-0 text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">Ghi chú</p>
      <Icon15 />
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute bg-[rgba(244,241,235,0.5)] border-[rgba(22,89,74,0.1)] border-b border-solid h-[40.5px] left-0 top-0 w-[1261px]" data-name="Table Row">
      <Text8 />
      <Text9 />
      <Text10 />
      <Text11 />
      <Text12 />
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute h-[45px] left-0 top-0 w-[214.75px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px] whitespace-nowrap">21/05/2026</p>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute h-[45px] left-[214.75px] top-0 w-[238.313px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[16px] text-[#16594a] text-[14px] top-[12.5px] whitespace-nowrap">82</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute h-[45px] left-[453.06px] top-0 w-[279.375px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[12.5px] whitespace-nowrap">31.200.000đ</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute h-[45px] left-[732.44px] top-0 w-[267.875px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[16px] text-[#6c7878] text-[14px] top-[12.5px] whitespace-nowrap">4.200.000đ</p>
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute bg-[#fef3c6] content-stretch flex h-[16px] items-start left-[1016.31px] px-[8px] py-[2px] rounded-[33554400px] top-[16.5px] w-[86.922px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[14.286px] relative shrink-0 text-[#bb4d00] text-[10px] whitespace-nowrap">Cao điểm thứ 7</p>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[40.5px] w-[1261px]" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <Text13 />
    </div>
  );
}

function TableRow2() {
  return (
    <div className="[word-break:break-word] absolute bg-[rgba(244,241,235,0.2)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[85.5px] w-[1261px] whitespace-nowrap" data-name="Table Row">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px]">20/05/2026</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[230.75px] text-[#16594a] text-[14px] top-[12.5px]">70</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[469.06px] text-[#1c2d2b] text-[14px] top-[12.5px]">28.400.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[748.44px] text-[#6c7878] text-[14px] top-[12.5px]">3.800.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[1016.31px] text-[12px] text-[rgba(108,120,120,0.4)] top-[15.5px]">—</p>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="[word-break:break-word] absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[130.5px] w-[1261px] whitespace-nowrap" data-name="Table Row">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px]">19/05/2026</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[230.75px] text-[#16594a] text-[14px] top-[12.5px]">61</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[469.06px] text-[#1c2d2b] text-[14px] top-[12.5px]">25.100.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[748.44px] text-[#6c7878] text-[14px] top-[12.5px]">3.500.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[1016.31px] text-[12px] text-[rgba(108,120,120,0.4)] top-[15.5px]">—</p>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="[word-break:break-word] absolute bg-[rgba(244,241,235,0.2)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[175.5px] w-[1261px] whitespace-nowrap" data-name="Table Row">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px]">18/05/2026</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[230.75px] text-[#16594a] text-[14px] top-[12.5px]">48</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[469.06px] text-[#1c2d2b] text-[14px] top-[12.5px]">19.800.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[748.44px] text-[#6c7878] text-[14px] top-[12.5px]">2.900.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[1016.31px] text-[12px] text-[rgba(108,120,120,0.4)] top-[15.5px]">—</p>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="[word-break:break-word] absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[220.5px] w-[1261px] whitespace-nowrap" data-name="Table Row">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px]">17/05/2026</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[230.75px] text-[#16594a] text-[14px] top-[12.5px]">56</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[469.06px] text-[#1c2d2b] text-[14px] top-[12.5px]">22.300.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[748.44px] text-[#6c7878] text-[14px] top-[12.5px]">3.100.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[1016.31px] text-[12px] text-[rgba(108,120,120,0.4)] top-[15.5px]">—</p>
    </div>
  );
}

function TableRow6() {
  return (
    <div className="[word-break:break-word] absolute bg-[rgba(244,241,235,0.2)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[265.5px] w-[1261px] whitespace-nowrap" data-name="Table Row">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px]">16/05/2026</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[230.75px] text-[#16594a] text-[14px] top-[12.5px]">42</p>
      <p className="absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[469.06px] text-[#1c2d2b] text-[14px] top-[12.5px]">18.500.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[748.44px] text-[#6c7878] text-[14px] top-[12.5px]">2.600.000đ</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[1016.31px] text-[12px] text-[rgba(108,120,120,0.4)] top-[15.5px]">—</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute h-[45px] left-0 top-0 w-[214.75px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-[16px] not-italic text-[#1c2d2b] text-[12px] top-[14.5px] whitespace-nowrap">15/05/2026</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[45px] left-[214.75px] top-0 w-[238.313px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[16px] text-[#16594a] text-[14px] top-[12.5px] whitespace-nowrap">38</p>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute h-[45px] left-[453.06px] top-0 w-[279.375px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[12.5px] whitespace-nowrap">15.600.000đ</p>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute h-[45px] left-[732.44px] top-0 w-[267.875px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-[16px] text-[#6c7878] text-[14px] top-[12.5px] whitespace-nowrap">2.200.000đ</p>
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute bg-[#fef3c6] content-stretch flex h-[16px] items-start left-[1016.31px] px-[8px] py-[2px] rounded-[33554400px] top-[16.5px] w-[58.438px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[14.286px] relative shrink-0 text-[#bb4d00] text-[10px] whitespace-nowrap">Chủ nhật</p>
    </div>
  );
}

function TableRow7() {
  return (
    <div className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[45px] left-0 top-[310.5px] w-[1261px]" data-name="Table Row">
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
      <Text14 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[356px] relative shrink-0 w-full" data-name="Table">
      <TableRow />
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col h-[356px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Table />
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-white h-[429px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container16 />
          <Container18 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[531px] items-start relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container15 />
    </div>
  );
}

function Container9() {
  return (
    <div className="flex-[840_0_0] min-h-px relative w-[1311px]" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="flex-[1311_0_0] h-[904px] min-w-px relative" data-name="Main Content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Header />
        <Container9 />
      </div>
    </div>
  );
}

function ManagerDashboard() {
  return (
    <div className="bg-[#f4f1eb] content-stretch flex h-[904px] items-start overflow-clip relative shrink-0 w-[1551px]" data-name="ManagerDashboard">
      <Sidebar />
      <MainContent />
    </div>
  );
}

export default function ThitKWebsiteTheoMoTCopy() {
  return (
    <div className="bg-[#f4f1eb] content-stretch flex flex-col items-start relative size-full" data-name="Thiết kế website theo mô tả (Copy)">
      <ManagerDashboard />
    </div>
  );
}