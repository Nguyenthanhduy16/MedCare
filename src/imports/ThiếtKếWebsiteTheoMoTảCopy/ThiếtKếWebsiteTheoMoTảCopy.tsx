import svgPaths from "./svg-84sh50ed8h";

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
          <path d={svgPaths.pff0fc00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d76d410} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2f091200} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p39897300} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[105.297px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-white top-0 whitespace-nowrap">Bảng điều khiển</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#16594a] h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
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
          <path d="M12 13.3333V6.66667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d="M8 13.3333V2.66667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d="M4 13.3333V9.33333" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[54.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.6)] top-0 whitespace-nowrap">Báo cáo</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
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
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[24px] left-0 text-[#1c2d2b] text-[16px] top-0 whitespace-nowrap">Bảng điều khiển</p>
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

function Icon9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M9.16667 1.66667V3.33333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M4.16667 1.66667V3.33333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p14d7e000} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p4de1bc0} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p12dc99f0} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[#16594a] relative rounded-[16px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-0 size-[14px] top-px" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p33b0c200} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22ad4980} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[16px] relative shrink-0 w-[112.094px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon10 />
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[18px] text-[#096] text-[12px] top-[-1px] whitespace-nowrap">+15% tuần trước</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-start justify-between left-[20px] top-[20px] w-[258px]" data-name="Container">
      <Container13 />
      <Text8 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute h-[32px] left-[20px] top-[72px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#1c2d2b] text-[24px] top-0 whitespace-nowrap">82</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[20px] top-[106px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">Lượt khám hôm nay</p>
    </div>
  );
}

function StatCard() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.1)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[144px] left-0 rounded-[16px] top-0 w-[300px]" data-name="StatCard">
      <Container12 />
      <Container14 />
      <Container15 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M6.66667 1.66667V5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 1.66667V5" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1da67b80} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M2.5 8.33333H17.5" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-[#2b7fff] relative rounded-[16px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-0 size-[14px] top-px" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p33b0c200} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22ad4980} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[16px] relative shrink-0 w-[97.656px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon12 />
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[18px] text-[#096] text-[12px] top-[-1px] whitespace-nowrap">+8% hôm qua</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-start justify-between left-[20px] top-[20px] w-[258px]" data-name="Container">
      <Container17 />
      <Text9 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute h-[32px] left-[20px] top-[72px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#1c2d2b] text-[24px] top-0 whitespace-nowrap">34</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[20px] top-[106px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">Lịch hẹn đặt trước</p>
    </div>
  );
}

function StatCard1() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.1)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[144px] left-[316px] rounded-[16px] top-0 w-[300px]" data-name="StatCard">
      <Container16 />
      <Container18 />
      <Container19 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M10 1.66667V18.3333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3055a600} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[#d9652e] relative rounded-[16px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-0 size-[14px] top-px" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p33b0c200} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22ad4980} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[16px] relative shrink-0 w-[111.891px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon14 />
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[18px] text-[#096] text-[12px] top-[-1px] whitespace-nowrap">+12% tuần trước</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-start justify-between left-[20px] top-[20px] w-[258px]" data-name="Container">
      <Container21 />
      <Text10 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute h-[32px] left-[20px] top-[72px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#1c2d2b] text-[24px] top-0 whitespace-nowrap">31.2M đ</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[20px] top-[106px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">Doanh thu hôm nay</p>
    </div>
  );
}

function StatCard2() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.1)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[144px] left-[632px] rounded-[16px] top-0 w-[300px]" data-name="StatCard">
      <Container20 />
      <Container22 />
      <Container23 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2f5eb900} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container25() {
  return (
    <div className="bg-[#ad46ff] relative rounded-[16px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-0 size-[14px] top-px" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p2f16b080} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2c084200} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[16px] relative shrink-0 w-[96.938px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon16 />
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[18px] text-[#fb2c36] text-[12px] top-[-1px] whitespace-nowrap">−1 so với thứ 6</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-start justify-between left-[20px] top-[20px] w-[258px]" data-name="Container">
      <Container25 />
      <Text11 />
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute h-[32px] left-[20px] top-[72px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#1c2d2b] text-[24px] top-0 whitespace-nowrap">6</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[20px] top-[106px] w-[258px]" data-name="Container">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">Nhân sự đang trực</p>
    </div>
  );
}

function StatCard3() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.1)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[144px] left-[948px] rounded-[16px] top-0 w-[300px]" data-name="StatCard">
      <Container24 />
      <Container26 />
      <Container27 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[144px] relative shrink-0 w-full" data-name="Container">
      <StatCard />
      <StatCard1 />
      <StatCard2 />
      <StatCard3 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[27px] left-0 text-[#1c2d2b] text-[18px] top-0 whitespace-nowrap">Doanh thu theo ngày</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6c7878] text-[12px] whitespace-nowrap">Tuần 21–27/05/2026 · Tổng: 160.9M đ</p>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col h-[43px] items-start pr-[361.891px] relative shrink-0 w-[572px]" data-name="Container">
      <Heading1 />
      <Paragraph3 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[2.27%_0.87%_15.91%_11.36%]" data-name="Group">
      <div className="absolute inset-[-0.28%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 502 181">
          <g id="Group">
            <path d="M0 180.5H502" id="Vector" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 135.5H502" id="Vector_2" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 90.5H502" id="Vector_3" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 45.5H502" id="Vector_4" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 0.5H502" id="Vector_5" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[2.27%_0.87%_15.91%_11.36%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 503 180">
        <g id="Group">
          <path d="M36.3571 0V180" id="Vector" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M108.071 0V180" id="Vector_2" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M179.786 0V180" id="Vector_3" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M251.5 0V180" id="Vector_4" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M323.214 0V180" id="Vector_5" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M394.929 0V180" id="Vector_6" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M466.643 0V180" id="Vector_7" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M0.5 0V180" id="Vector_8" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M502.5 0V180" id="Vector_9" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[2.27%_0.87%_15.91%_11.36%]" data-name="Group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[86.15%_81.06%_7.04%_16.32%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_81.06%_7.04%_16.32%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T2</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[86.15%_68.43%_7.04%_28.77%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_68.43%_7.04%_28.77%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T3</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[86.15%_55.98%_7.04%_41.4%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_55.98%_7.04%_41.4%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T4</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents inset-[86.15%_43.44%_7.04%_53.93%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_43.44%_7.04%_53.93%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T5</p>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[86.15%_30.82%_7.04%_66.38%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_30.82%_7.04%_66.38%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T6</p>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[86.15%_18.37%_7.04%_79.01%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_18.37%_7.04%_79.01%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T7</p>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[86.15%_5.57%_7.04%_91.28%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_5.57%_7.04%_91.28%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">CN</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[86.15%_5.57%_7.04%_16.32%]" data-name="Group">
      <Group5 />
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[86.15%_5.57%_7.04%_16.32%]" data-name="Group">
      <Group4 />
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents inset-[80.87%_90.03%_13.23%_6.99%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[80.87%_90.03%_13.23%_6.99%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">0M</p>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[60.41%_90.03%_33.68%_6.99%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[60.41%_90.03%_33.68%_6.99%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">8M</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[39.96%_90.03%_54.13%_6.12%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[39.96%_90.03%_54.13%_6.12%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">16M</p>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[19.5%_90.03%_74.59%_5.77%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[19.5%_90.03%_74.59%_5.77%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">24M</p>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[0.52%_90.03%_93.57%_5.77%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.52%_90.03%_93.57%_5.77%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">32M</p>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[0.52%_90.03%_13.23%_5.77%]" data-name="Group">
      <Group14 />
      <Group15 />
      <Group16 />
      <Group17 />
      <Group18 />
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[0.52%_90.03%_13.23%_5.77%]" data-name="Group">
      <Group13 />
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute inset-[36.79%_80.07%_15.91%_15.03%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 104.062">
        <g id="Group">
          <path d={svgPaths.p2c35f900} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[27.07%_67.53%_15.91%_27.57%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 125.438">
        <g id="Group">
          <path d={svgPaths.p5f64200} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute inset-[33.47%_55%_15.91%_40.11%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 111.375">
        <g id="Group">
          <path d={svgPaths.p37eb30e0} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute inset-[19.91%_42.46%_15.91%_52.65%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 141.188">
        <g id="Group">
          <path d={svgPaths.p1dbadb00} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute inset-[11.48%_29.92%_15.91%_65.18%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 159.75">
        <g id="Group">
          <path d={svgPaths.p38d4500} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute inset-[4.32%_17.38%_15.91%_77.72%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 175.5">
        <g id="Group">
          <path d={svgPaths.p29f9280} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute inset-[44.2%_4.85%_15.91%_90.26%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 87.75">
        <g id="Group">
          <path d={svgPaths.p16bf5f00} fill="var(--fill-0, #16594A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[4.32%_4.85%_15.91%_15.03%]" data-name="Group">
      <Group22 />
      <Group23 />
      <Group24 />
      <Group25 />
      <Group26 />
      <Group27 />
      <Group28 />
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents inset-[4.32%_4.85%_15.91%_15.03%]" data-name="Group">
      <Group21 />
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents inset-[4.32%_4.85%_15.91%_15.03%]" data-name="Group">
      <Group20 />
    </div>
  );
}

function Surface() {
  return (
    <div className="absolute h-[220px] left-0 overflow-clip top-0 w-[572px]" data-name="Surface">
      <Group />
      <Group3 />
      <Group12 />
      <Group19 />
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[220px] relative shrink-0 w-full" data-name="Container">
      <Surface />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[321px] items-start left-0 pb-px pt-[21px] px-[21px] rounded-[16px] top-0 w-[614px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container30 />
      <Container31 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[27px] left-0 text-[#1c2d2b] text-[18px] top-0 whitespace-nowrap">Lượt khám theo ngày</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6c7878] text-[12px] whitespace-nowrap">Tuần 21–27/05/2026 · Tổng: 397 lượt</p>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col h-[43px] items-start pr-[367.406px] relative shrink-0 w-[572px]" data-name="Container">
      <Heading2 />
      <Paragraph4 />
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute inset-[2.27%_0.87%_15.91%_11.36%]" data-name="Group">
      <div className="absolute inset-[-0.28%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 502 181">
          <g id="Group">
            <path d="M0 180.5H502" id="Vector" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 135.5H502" id="Vector_2" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 90.5H502" id="Vector_3" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 45.5H502" id="Vector_4" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
            <path d="M0 0.5H502" id="Vector_5" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute inset-[2.27%_0.87%_15.91%_11.36%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 503 180">
        <g id="Group">
          <path d="M0.5 0V180" id="Vector" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M84.1667 0V180" id="Vector_2" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M167.833 0V180" id="Vector_3" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M251.5 0V180" id="Vector_4" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M335.167 0V180" id="Vector_5" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M418.833 0V180" id="Vector_6" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
          <path d="M502.5 0V180" id="Vector_7" stroke="var(--stroke-0, #E2EDE8)" strokeDasharray="3 3" />
        </g>
      </svg>
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents inset-[2.27%_0.87%_15.91%_11.36%]" data-name="Group">
      <Group30 />
      <Group31 />
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[86.15%_87.33%_7.04%_10.05%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_87.33%_7.04%_10.05%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T2</p>
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents inset-[86.15%_72.61%_7.04%_24.59%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_72.61%_7.04%_24.59%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T3</p>
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents inset-[86.15%_58.07%_7.04%_39.31%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_58.07%_7.04%_39.31%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T4</p>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[86.15%_43.44%_7.04%_53.93%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_43.44%_7.04%_53.93%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T5</p>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[86.15%_28.73%_7.04%_68.47%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_28.73%_7.04%_68.47%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T6</p>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[86.15%_14.19%_7.04%_83.19%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_14.19%_7.04%_83.19%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">T7</p>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[86.15%_0.02%_7.04%_96.83%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[86.15%_0.02%_7.04%_96.83%] leading-[normal] not-italic text-[#6c7878] text-[12px] text-center whitespace-nowrap">CN</p>
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[86.15%_0.02%_7.04%_10.05%]" data-name="Group">
      <Group34 />
      <Group35 />
      <Group36 />
      <Group37 />
      <Group38 />
      <Group39 />
      <Group40 />
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[86.15%_0.02%_7.04%_10.05%]" data-name="Group">
      <Group33 />
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute contents inset-[80.87%_90.03%_13.23%_8.74%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[80.87%_90.03%_13.23%_8.74%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">0</p>
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute contents inset-[60.41%_90.03%_33.68%_7.52%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[60.41%_90.03%_33.68%_7.52%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">25</p>
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents inset-[39.96%_90.03%_54.13%_7.52%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[39.96%_90.03%_54.13%_7.52%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">50</p>
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute contents inset-[19.5%_90.03%_74.59%_7.69%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[19.5%_90.03%_74.59%_7.69%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">75</p>
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute contents inset-[0.52%_90.03%_93.57%_6.64%]" data-name="Group">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.52%_90.03%_93.57%_6.64%] leading-[normal] not-italic text-[#6c7878] text-[11px] text-right whitespace-nowrap">100</p>
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents inset-[0.52%_90.03%_13.23%_6.64%]" data-name="Group">
      <Group43 />
      <Group44 />
      <Group45 />
      <Group46 />
      <Group47 />
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute contents inset-[0.52%_90.03%_13.23%_6.64%]" data-name="Group">
      <Group42 />
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute inset-[15.18%_0.17%_45.18%_10.66%]" data-name="Group">
      <div className="absolute inset-[-1.43%_-0.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 512.5 89.7">
          <g id="Group">
            <path d={svgPaths.p1ea67100} id="Vector" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
            <g id="Group_2">
              <path d={svgPaths.p244641b0} fill="var(--fill-0, #D9652E)" id="Vector_2" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
              <path d={svgPaths.p2943ebc0} fill="var(--fill-0, #D9652E)" id="Vector_3" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
              <path d={svgPaths.p1caf9e00} fill="var(--fill-0, #D9652E)" id="Vector_4" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
              <path d={svgPaths.p326d9100} fill="var(--fill-0, #D9652E)" id="Vector_5" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
              <path d={svgPaths.p1418ea00} fill="var(--fill-0, #D9652E)" id="Vector_6" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
              <path d={svgPaths.p34588680} fill="var(--fill-0, #D9652E)" id="Vector_7" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
              <path d={svgPaths.p3319c100} fill="var(--fill-0, #D9652E)" id="Vector_8" stroke="var(--stroke-0, #D9652E)" strokeWidth="2.5" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

function Surface1() {
  return (
    <div className="absolute h-[220px] left-0 overflow-clip top-0 w-[572px]" data-name="Surface">
      <Group29 />
      <Group32 />
      <Group41 />
      <Group48 />
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[220px] relative shrink-0 w-full" data-name="Container">
      <Surface1 />
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[321px] items-start left-[634px] pb-px pt-[21px] px-[21px] rounded-[16px] top-0 w-[614px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container33 />
      <Container34 />
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[321px] relative shrink-0 w-full" data-name="Container">
      <Container29 />
      <Container32 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[27px] left-0 text-[#1c2d2b] text-[18px] top-0 whitespace-nowrap">Lịch hẹn sắp tới hôm nay</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[16px] relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Semi_Bold',sans-serif] leading-[16px] left-0 not-italic text-[#16594a] text-[12px] top-0 whitespace-nowrap">07:00</p>
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[#1c2d2b] text-[14px] top-0 whitespace-nowrap">Nguyễn Văn A</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">BS. Lan Anh · Nội khoa</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="flex-[1046.641_0_0] h-[36px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph5 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="bg-[#d0fae5] h-[23px] relative rounded-[33554400px] shrink-0 w-[63.359px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[15px] left-[10px] text-[#007a55] text-[10px] top-[4px] whitespace-nowrap">Xác nhận</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[16px] h-[57px] items-center pb-[11px] pt-[10px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <Container38 />
      <Container39 />
      <Text12 />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[16px] relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Semi_Bold',sans-serif] leading-[16px] left-0 not-italic text-[#16594a] text-[12px] top-0 whitespace-nowrap">07:30</p>
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[#1c2d2b] text-[14px] top-0 whitespace-nowrap">Trần Thị B</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">BS. Minh · Tim mạch</p>
    </div>
  );
}

function Container42() {
  return (
    <div className="flex-[1039.656_0_0] h-[36px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="bg-[#fef3c6] h-[23px] relative rounded-[33554400px] shrink-0 w-[70.344px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[15px] left-[10px] text-[#bb4d00] text-[10px] top-[4px] whitespace-nowrap">Chờ duyệt</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex gap-[16px] h-[57px] items-center pb-[11px] pt-[10px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <Container41 />
      <Container42 />
      <Text13 />
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[16px] relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Semi_Bold',sans-serif] leading-[16px] left-0 not-italic text-[#16594a] text-[12px] top-0 whitespace-nowrap">08:00</p>
      </div>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[#1c2d2b] text-[14px] top-0 whitespace-nowrap">Lê Văn C</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">BS. Hương · Nhi khoa</p>
    </div>
  );
}

function Container45() {
  return (
    <div className="flex-[1046.641_0_0] h-[36px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="bg-[#d0fae5] h-[23px] relative rounded-[33554400px] shrink-0 w-[63.359px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[15px] left-[10px] text-[#007a55] text-[10px] top-[4px] whitespace-nowrap">Xác nhận</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex gap-[16px] h-[57px] items-center pb-[11px] pt-[10px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <Container44 />
      <Container45 />
      <Text14 />
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[16px] relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Semi_Bold',sans-serif] leading-[16px] left-0 not-italic text-[#16594a] text-[12px] top-0 whitespace-nowrap">09:00</p>
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[#1c2d2b] text-[14px] top-0 whitespace-nowrap">Phạm Thị D</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">BS. Lan Anh · Nội khoa</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="flex-[1035.328_0_0] h-[36px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="bg-[#f3f4f6] h-[23px] relative rounded-[33554400px] shrink-0 w-[74.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[15px] left-[10px] text-[#6a7282] text-[10px] top-[4px] whitespace-nowrap">Hoàn thành</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex gap-[16px] h-[57px] items-center pb-[11px] pt-[10px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <Container47 />
      <Container48 />
      <Text15 />
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[16px] relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Semi_Bold',sans-serif] leading-[16px] left-0 not-italic text-[#16594a] text-[12px] top-0 whitespace-nowrap">10:00</p>
      </div>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[#1c2d2b] text-[14px] top-0 whitespace-nowrap">Hoàng Văn E</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">BS. Minh · Tim mạch</p>
    </div>
  );
}

function Container51() {
  return (
    <div className="flex-[1039.656_0_0] h-[36px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph13 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="bg-[#fef3c6] h-[23px] relative rounded-[33554400px] shrink-0 w-[70.344px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[15px] left-[10px] text-[#bb4d00] text-[10px] top-[4px] whitespace-nowrap">Chờ duyệt</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex gap-[16px] h-[56px] items-center py-[10px] relative shrink-0 w-full" data-name="Container">
      <Container50 />
      <Container51 />
      <Text16 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[316px] items-start relative shrink-0 w-full" data-name="Container">
      <Container37 />
      <Container40 />
      <Container43 />
      <Container46 />
      <Container49 />
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-white drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[401px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-px pt-[21px] px-[21px] relative size-full">
        <Heading3 />
        <Container36 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[914px] items-start relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container28 />
      <Container35 />
    </div>
  );
}

function Container9() {
  return (
    <div className="flex-[840_0_0] min-h-px relative w-[1311px]" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[24px] pr-[39px] pt-[24px] relative size-full">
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