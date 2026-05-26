import svgPaths from "./svg-f4l7av00a8";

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
          <path d={svgPaths.p32887f80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3694d280} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1f197700} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3bf3e100} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[52.844px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-white top-0 whitespace-nowrap">Nhân sự</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#16594a] h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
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
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[24px] left-0 text-[#1c2d2b] text-[16px] top-0 whitespace-nowrap">Nhân sự</p>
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
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Tổng nhân viên</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[135.28px] text-[#16594a] text-[24px] text-center top-0 whitespace-nowrap">8</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-0 pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[303.75px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Bác sĩ</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[135.03px] text-[#155dfc] text-[24px] text-center top-0 whitespace-nowrap">3</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-[319.75px] pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[303.75px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph5 />
      <Paragraph6 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Điều dưỡng</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[135.2px] text-[#9810fa] text-[24px] text-center top-0 whitespace-nowrap">2</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-[639.5px] pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[303.75px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph7 />
      <Paragraph8 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px] text-center">Đang trực hôm nay</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[32px] left-[135.14px] text-[#d9652e] text-[24px] text-center top-0 whitespace-nowrap">6</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] flex flex-col gap-[4px] h-[86px] items-start left-[959.25px] pb-px pt-[17px] px-[17px] rounded-[16px] top-0 w-[303.75px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Paragraph9 />
      <Paragraph10 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[86px] relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container13 />
      <Container14 />
      <Container15 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[27px] left-0 text-[#1c2d2b] text-[18px] top-0 whitespace-nowrap">Lịch làm việc tuần 21–27/05/2026</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-px relative text-[#6c7878] text-[12px]">Nhấn vào ô để bật/tắt ca làm việc</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[45px] relative shrink-0 w-[289.031px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-start relative size-full">
        <Heading1 />
        <Paragraph11 />
      </div>
    </div>
  );
}

function Text9() {
  return <div className="absolute bg-[#16594a] left-0 rounded-[4px] size-[12px] top-[2px]" data-name="Text" />;
}

function Text8() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text9 />
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[16px] text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">{` Có ca`}</p>
      </div>
    </div>
  );
}

function Text11() {
  return <div className="absolute bg-[#eae6dc] left-0 rounded-[4px] size-[12px] top-[2px]" data-name="Text" />;
}

function Text10() {
  return (
    <div className="h-[16px] relative shrink-0 w-[42.047px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text11 />
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] left-[16px] text-[#6c7878] text-[12px] top-[-1px] whitespace-nowrap">{` Nghỉ`}</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[16px] relative shrink-0 w-[99.156px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Text8 />
        <Text10 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(22,89,74,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[20px] relative size-full">
          <Container18 />
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function TableRow() {
  return (
    <div className="[word-break:break-word] absolute border-[rgba(22,89,74,0.1)] border-b border-solid font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[40.5px] leading-[16px] left-0 text-[#6c7878] text-[12px] top-0 w-[1245px]" data-name="Table Row">
      <p className="absolute left-[16px] top-[12px] w-[176px]">Nhân viên</p>
      <p className="absolute left-[216px] top-[12px] w-[80px]">Vai trò</p>
      <p className="-translate-x-1/2 absolute left-[360.83px] text-center top-[12px] w-[97.656px]">T2</p>
      <p className="-translate-x-1/2 absolute left-[474.48px] text-center top-[12px] w-[97.656px]">T3</p>
      <p className="-translate-x-1/2 absolute left-[588.14px] text-center top-[12px] w-[97.656px]">T4</p>
      <p className="-translate-x-1/2 absolute left-[701.8px] text-center top-[12px] w-[97.656px]">T5</p>
      <p className="-translate-x-1/2 absolute left-[815.45px] text-center top-[12px] w-[97.656px]">T6</p>
      <p className="-translate-x-1/2 absolute left-[929.11px] text-center top-[12px] w-[97.656px]">T7</p>
      <p className="-translate-x-1/2 absolute left-[1042.77px] text-center top-[12px] w-[97.656px]">CN</p>
      <p className="-translate-x-1/2 absolute left-[1172.3px] text-center top-[12px] w-[129.406px]">Tổng ca</p>
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[18.5px] whitespace-nowrap">BS. Nguyễn Thị Lan Anh</p>
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute bg-[rgba(22,89,74,0.1)] content-stretch flex h-[23px] items-start left-[216px] px-[8px] py-[4px] rounded-[33554400px] top-[18.5px] w-[49.156px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#16594a] text-[12px] whitespace-nowrap">Bác sĩ</p>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[344.83px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[458.48px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[572.14px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[685.8px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute bg-[#eae6dc] left-[913.11px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute bg-[#eae6dc] left-[1026.77px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute h-[57px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[72.89px] text-[#16594a] text-[14px] text-center top-[18.5px] whitespace-nowrap">5</p>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[57px] left-0 top-[40.5px] w-[1245px]" data-name="Table Row">
      <TableCell />
      <Text12 />
      <Button8 />
      <Button9 />
      <Button10 />
      <Button11 />
      <Button12 />
      <Button13 />
      <Button14 />
      <TableCell1 />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[18.5px] whitespace-nowrap">BS. Trần Văn Minh</p>
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute bg-[rgba(22,89,74,0.1)] content-stretch flex h-[23px] items-start left-[216px] px-[8px] py-[4px] rounded-[33554400px] top-[18.5px] w-[49.156px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#16594a] text-[12px] whitespace-nowrap">Bác sĩ</p>
    </div>
  );
}

function Button15() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[344.83px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button16() {
  return (
    <div className="absolute bg-[#eae6dc] left-[458.48px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button17() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[572.14px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button18() {
  return (
    <div className="absolute bg-[#eae6dc] left-[685.8px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button19() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button20() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[913.11px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button21() {
  return (
    <div className="absolute bg-[#eae6dc] left-[1026.77px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute h-[57px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[73.13px] text-[#16594a] text-[14px] text-center top-[18.5px] whitespace-nowrap">4</p>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="absolute bg-[rgba(244,241,235,0.3)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[57px] left-0 top-[97.5px] w-[1245px]" data-name="Table Row">
      <TableCell2 />
      <Text13 />
      <Button15 />
      <Button16 />
      <Button17 />
      <Button18 />
      <Button19 />
      <Button20 />
      <Button21 />
      <TableCell3 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[18.5px] whitespace-nowrap">BS. Lê Thị Hương</p>
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute bg-[rgba(22,89,74,0.1)] content-stretch flex h-[23px] items-start left-[216px] px-[8px] py-[4px] rounded-[33554400px] top-[18.5px] w-[49.156px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#16594a] text-[12px] whitespace-nowrap">Bác sĩ</p>
    </div>
  );
}

function Button22() {
  return (
    <div className="absolute bg-[#eae6dc] left-[344.83px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button23() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[458.48px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button24() {
  return (
    <div className="absolute bg-[#eae6dc] left-[572.14px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button25() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[685.8px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button26() {
  return (
    <div className="absolute bg-[#eae6dc] left-[799.45px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button27() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[913.11px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button28() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[1026.77px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[57px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[73.13px] text-[#16594a] text-[14px] text-center top-[18.5px] whitespace-nowrap">4</p>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[57px] left-0 top-[154.5px] w-[1245px]" data-name="Table Row">
      <TableCell4 />
      <Text14 />
      <Button22 />
      <Button23 />
      <Button24 />
      <Button25 />
      <Button26 />
      <Button27 />
      <Button28 />
      <TableCell5 />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute h-[65px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[22.5px] whitespace-nowrap">ĐD. Phạm Thị Mai</p>
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute bg-[#dbeafe] h-[43px] left-[216px] rounded-[33554400px] top-[12.5px] w-[46.156px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] left-0 text-[#1447e6] text-[12px] top-[3px] w-[39px]">Điều dưỡng</p>
    </div>
  );
}

function Button29() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[344.83px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button30() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[458.48px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button31() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[572.14px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button32() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[685.8px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button33() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button34() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[913.11px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button35() {
  return (
    <div className="absolute bg-[#eae6dc] left-[1026.77px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute h-[65px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[72.98px] text-[#16594a] text-[14px] text-center top-[22.5px] whitespace-nowrap">6</p>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="absolute bg-[rgba(244,241,235,0.3)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[65px] left-0 top-[211.5px] w-[1245px]" data-name="Table Row">
      <TableCell6 />
      <Text15 />
      <Button29 />
      <Button30 />
      <Button31 />
      <Button32 />
      <Button33 />
      <Button34 />
      <Button35 />
      <TableCell7 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute h-[65px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[22.5px] whitespace-nowrap">ĐD. Hoàng Văn Nam</p>
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute bg-[#dbeafe] h-[43px] left-[216px] rounded-[33554400px] top-[12.5px] w-[46.156px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] left-0 text-[#1447e6] text-[12px] top-[3px] w-[39px]">Điều dưỡng</p>
    </div>
  );
}

function Button36() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[344.83px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button37() {
  return (
    <div className="absolute bg-[#eae6dc] left-[458.48px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button38() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[572.14px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button39() {
  return (
    <div className="absolute bg-[#eae6dc] left-[685.8px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button40() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button41() {
  return (
    <div className="absolute bg-[#eae6dc] left-[913.11px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button42() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[1026.77px] rounded-[12px] size-[32px] top-[16.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="absolute h-[65px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[73.13px] text-[#16594a] text-[14px] text-center top-[22.5px] whitespace-nowrap">4</p>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[65px] left-0 top-[276.5px] w-[1245px]" data-name="Table Row">
      <TableCell8 />
      <Text16 />
      <Button36 />
      <Button37 />
      <Button38 />
      <Button39 />
      <Button40 />
      <Button41 />
      <Button42 />
      <TableCell9 />
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[18.5px] whitespace-nowrap">LT. Vũ Thị Hoa</p>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute bg-[#fef3c6] content-stretch flex h-[23px] items-start left-[216px] px-[8px] py-[4px] rounded-[33554400px] top-[18.5px] w-[50.391px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#bb4d00] text-[12px] whitespace-nowrap">Lễ tân</p>
    </div>
  );
}

function Button43() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[344.83px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button44() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[458.48px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button45() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[572.14px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button46() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[685.8px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button47() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button48() {
  return (
    <div className="absolute bg-[#eae6dc] left-[913.11px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button49() {
  return (
    <div className="absolute bg-[#eae6dc] left-[1026.77px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute h-[57px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[72.89px] text-[#16594a] text-[14px] text-center top-[18.5px] whitespace-nowrap">5</p>
    </div>
  );
}

function TableRow6() {
  return (
    <div className="absolute bg-[rgba(244,241,235,0.3)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[57px] left-0 top-[341.5px] w-[1245px]" data-name="Table Row">
      <TableCell10 />
      <Text17 />
      <Button43 />
      <Button44 />
      <Button45 />
      <Button46 />
      <Button47 />
      <Button48 />
      <Button49 />
      <TableCell11 />
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[18.5px] whitespace-nowrap">LT. Đặng Văn Tú</p>
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute bg-[#fef3c6] content-stretch flex h-[23px] items-start left-[216px] px-[8px] py-[4px] rounded-[33554400px] top-[18.5px] w-[50.391px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#bb4d00] text-[12px] whitespace-nowrap">Lễ tân</p>
    </div>
  );
}

function Button50() {
  return (
    <div className="absolute bg-[#eae6dc] left-[344.83px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button51() {
  return (
    <div className="absolute bg-[#eae6dc] left-[458.48px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button52() {
  return (
    <div className="absolute bg-[#eae6dc] left-[572.14px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function Button53() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[685.8px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button54() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button55() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[913.11px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button56() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[1026.77px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function TableCell13() {
  return (
    <div className="absolute h-[57px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[73.13px] text-[#16594a] text-[14px] text-center top-[18.5px] whitespace-nowrap">4</p>
    </div>
  );
}

function TableRow7() {
  return (
    <div className="absolute border-[rgba(22,89,74,0.05)] border-b border-solid h-[57px] left-0 top-[398.5px] w-[1245px]" data-name="Table Row">
      <TableCell12 />
      <Text18 />
      <Button50 />
      <Button51 />
      <Button52 />
      <Button53 />
      <Button54 />
      <Button55 />
      <Button56 />
      <TableCell13 />
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute h-[57.5px] left-0 top-0 w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#1c2d2b] text-[14px] top-[18.5px] whitespace-nowrap">DS. Bùi Thị Linh</p>
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute bg-[#f3e8ff] content-stretch flex h-[23px] items-start left-[216px] px-[8px] py-[4px] rounded-[33554400px] top-[18.5px] w-[58.109px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#8200db] text-[12px] whitespace-nowrap">Dược sĩ</p>
    </div>
  );
}

function Button57() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[344.83px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button58() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[458.48px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button59() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[572.14px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button60() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[685.8px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button61() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[799.45px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button62() {
  return (
    <div className="absolute bg-[#16594a] drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] left-[913.11px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] font-semibold leading-[16px] left-[15.5px] text-[12px] text-center text-white top-[7px] whitespace-nowrap">✓</p>
    </div>
  );
}

function Button63() {
  return (
    <div className="absolute bg-[#eae6dc] left-[1026.77px] rounded-[12px] size-[32px] top-[12.5px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] left-[16.25px] text-[#6c7878] text-[12px] text-center top-[7px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute h-[57.5px] left-[1099.59px] top-0 w-[145.406px]" data-name="Table Cell">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[20px] left-[72.98px] text-[#16594a] text-[14px] text-center top-[18.5px] whitespace-nowrap">6</p>
    </div>
  );
}

function TableRow8() {
  return (
    <div className="absolute bg-[rgba(244,241,235,0.3)] border-[rgba(22,89,74,0.05)] border-b border-solid h-[57.5px] left-0 top-[455.5px] w-[1245px]" data-name="Table Row">
      <TableCell14 />
      <Text19 />
      <Button57 />
      <Button58 />
      <Button59 />
      <Button60 />
      <Button61 />
      <Button62 />
      <Button63 />
      <TableCell15 />
    </div>
  );
}

function TableCell16() {
  return (
    <div className="absolute h-[45px] left-0 top-[-2px] w-[208px]" data-name="Table Cell">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] left-[16px] text-[#1c2d2b] text-[12px] top-[14px] whitespace-nowrap">Tổng nhân sự/ngày</p>
    </div>
  );
}

function Text20() {
  return (
    <div className="absolute bg-[#d0fae5] content-stretch flex h-[19px] items-start left-[349.2px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[23.234px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#007a55] text-[12px] text-center whitespace-nowrap">6</p>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute bg-[#d0fae5] content-stretch flex h-[19px] items-start left-[462.78px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[23.391px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#007a55] text-[12px] text-center whitespace-nowrap">5</p>
    </div>
  );
}

function Text22() {
  return (
    <div className="absolute bg-[#d0fae5] content-stretch flex h-[19px] items-start left-[576.52px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[23.234px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#007a55] text-[12px] text-center whitespace-nowrap">6</p>
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute bg-[#d0fae5] content-stretch flex h-[19px] items-start left-[690.17px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[23.234px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#007a55] text-[12px] text-center whitespace-nowrap">6</p>
    </div>
  );
}

function Text24() {
  return (
    <div className="absolute bg-[#d0fae5] content-stretch flex h-[19px] items-start left-[804.09px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[22.719px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#007a55] text-[12px] text-center whitespace-nowrap">7</p>
    </div>
  );
}

function Text25() {
  return (
    <div className="absolute bg-[#d0fae5] content-stretch flex h-[19px] items-start left-[917.41px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[23.391px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#007a55] text-[12px] text-center whitespace-nowrap">5</p>
    </div>
  );
}

function Text26() {
  return (
    <div className="absolute bg-[#fef3c6] content-stretch flex h-[19px] items-start left-[1031.09px] px-[8px] py-[2px] rounded-[33554400px] top-[13px] w-[23.344px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#bb4d00] text-[12px] text-center whitespace-nowrap">3</p>
    </div>
  );
}

function TableRow9() {
  return (
    <div className="absolute bg-[rgba(226,237,232,0.4)] border-[rgba(22,89,74,0.2)] border-solid border-t-2 h-[45px] left-0 top-[513px] w-[1245px]" data-name="Table Row">
      <TableCell16 />
      <Text20 />
      <Text21 />
      <Text22 />
      <Text23 />
      <Text24 />
      <Text25 />
      <Text26 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[558px] relative shrink-0 w-full" data-name="Table">
      <TableRow />
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
      <TableRow9 />
    </div>
  );
}

function StaffScheduleSection() {
  return (
    <div className="content-stretch flex flex-col h-[558px] items-start overflow-clip relative shrink-0 w-full" data-name="StaffScheduleSection">
      <Table />
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[574px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <StaffScheduleSection />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-white h-[654px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container17 />
          <Container20 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[756px] items-start relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container16 />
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