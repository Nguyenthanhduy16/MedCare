import svgPaths from "./svg-zxkj8doegp";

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
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[54.641px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[14px] text-white top-0 whitespace-nowrap">Lịch hẹn</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#16594a] h-[40px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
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
      <p className="[word-break:break-word] absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[24px] left-0 text-[#1c2d2b] text-[16px] top-0 whitespace-nowrap">Lịch hẹn</p>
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
    <div className="h-[20px] relative shrink-0 w-[347.891px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#6c7878] text-[14px] top-0 whitespace-nowrap">Kéo thả thẻ lịch hẹn để điều phối sang khung giờ khác</p>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-[16px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 3.33333V12.6667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#16594a] h-[36px] relative rounded-[16px] shrink-0 w-[146.547px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon9 />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[85.5px] text-[14px] text-center text-white top-[8px] whitespace-nowrap">{` Thêm lịch hẹn`}</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph3 />
      <Button8 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[20px] size-[16px] top-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_7_1785)" id="Icon">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
          <path d="M8 4V8L10.6667 9.33333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_7_1785">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute h-[20px] left-[44px] top-[12px] w-[216.203px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-0 text-[14px] text-white top-0 whitespace-nowrap">Lịch khám Thứ Năm, 21/05/2026</p>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[1189.03px] top-[14px] w-[51.969px]" data-name="Text">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] whitespace-nowrap">6 lịch hẹn</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[#16594a] h-[44px] relative shrink-0 w-full" data-name="Container">
      <Icon10 />
      <Text8 />
      <Text9 />
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">07:00</p>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] min-w-px relative text-[#1c2d2b] text-[12px]">Nguyễn Văn A</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[15px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#6c7878] text-[10px] top-0 whitespace-nowrap">BS. Lan Anh · Nội khoa</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col h-[31px] items-start left-0 top-0 w-[102.047px]" data-name="Container">
      <Paragraph4 />
      <Paragraph5 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M0.5 0.5L6.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[106.05px] size-[12px] top-[2px]" data-name="Button">
      <Icon11 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute h-[31px] left-[12px] top-[8px] w-[118.047px]" data-name="Container">
      <Container17 />
      <Button9 />
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute bg-[#d0fae5] border border-[#a4f4cf] border-solid h-[21px] left-[12px] rounded-[33554400px] top-[45px] w-[60.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[15px] left-[8px] text-[#007a55] text-[10px] top-[2px] whitespace-nowrap">Xác nhận</p>
    </div>
  );
}

function AppointmentCard() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.15)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[76px] left-0 rounded-[12px] top-0 w-[144.047px]" data-name="AppointmentCard">
      <Container16 />
      <Text11 />
    </div>
  );
}

function Container15() {
  return (
    <div className="flex-[1146_0_0] h-[76px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <AppointmentCard />
      </div>
    </div>
  );
}

function TimeSlotDropZone() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[92px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text10 />
        <Container15 />
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">07:30</p>
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] min-w-px relative text-[#1c2d2b] text-[12px]">Trần Thị B</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[15px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#6c7878] text-[10px] top-0 whitespace-nowrap">BS. Minh · Tim mạch</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col h-[31px] items-start left-0 top-0 w-[91.063px]" data-name="Container">
      <Paragraph6 />
      <Paragraph7 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M0.5 0.5L6.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[95.06px] size-[12px] top-[2px]" data-name="Button">
      <Icon12 />
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute h-[31px] left-[12px] top-[8px] w-[107.063px]" data-name="Container">
      <Container20 />
      <Button10 />
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#fee685] border-solid h-[21px] left-[12px] rounded-[33554400px] top-[45px] w-[67.984px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[15px] left-[8px] text-[#bb4d00] text-[10px] top-[2px] whitespace-nowrap">Chờ duyệt</p>
    </div>
  );
}

function AppointmentCard1() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.15)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[76px] left-0 rounded-[12px] top-0 w-[133.063px]" data-name="AppointmentCard">
      <Container19 />
      <Text13 />
    </div>
  );
}

function Container18() {
  return (
    <div className="flex-[1146_0_0] h-[76px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <AppointmentCard1 />
      </div>
    </div>
  );
}

function TimeSlotDropZone1() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[92px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text12 />
        <Container18 />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">08:00</p>
      </div>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] min-w-px relative text-[#1c2d2b] text-[12px]">Lê Văn C</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[15px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#6c7878] text-[10px] top-0 whitespace-nowrap">BS. Hương · Nhi khoa</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex flex-col h-[31px] items-start left-0 top-0 w-[97px]" data-name="Container">
      <Paragraph8 />
      <Paragraph9 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M0.5 0.5L6.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[101px] size-[12px] top-[2px]" data-name="Button">
      <Icon13 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute h-[31px] left-[12px] top-[8px] w-[113px]" data-name="Container">
      <Container23 />
      <Button11 />
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute bg-[#d0fae5] border border-[#a4f4cf] border-solid h-[21px] left-[12px] rounded-[33554400px] top-[45px] w-[60.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[15px] left-[8px] text-[#007a55] text-[10px] top-[2px] whitespace-nowrap">Xác nhận</p>
    </div>
  );
}

function AppointmentCard2() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.15)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[76px] left-0 rounded-[12px] top-0 w-[139px]" data-name="AppointmentCard">
      <Container22 />
      <Text15 />
    </div>
  );
}

function Container21() {
  return (
    <div className="flex-[1146_0_0] h-[76px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <AppointmentCard2 />
      </div>
    </div>
  );
}

function TimeSlotDropZone2() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[92px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text14 />
        <Container21 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">08:30</p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text17 />
      </div>
    </div>
  );
}

function TimeSlotDropZone3() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text16 />
        <Container24 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">09:00</p>
      </div>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] min-w-px relative text-[#1c2d2b] text-[12px]">Phạm Thị D</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[15px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#6c7878] text-[10px] top-0 whitespace-nowrap">BS. Lan Anh · Nội khoa</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex flex-col h-[31px] items-start left-0 top-0 w-[102.047px]" data-name="Container">
      <Paragraph10 />
      <Paragraph11 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M0.5 0.5L6.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[106.05px] size-[12px] top-[2px]" data-name="Button">
      <Icon14 />
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute h-[31px] left-[12px] top-[8px] w-[118.047px]" data-name="Container">
      <Container27 />
      <Button12 />
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute bg-[#f3f4f6] border border-[#e5e7eb] border-solid h-[21px] left-[12px] rounded-[33554400px] top-[45px] w-[72.281px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[15px] left-[8px] text-[#6a7282] text-[10px] top-[2px] whitespace-nowrap">Hoàn thành</p>
    </div>
  );
}

function AppointmentCard3() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.15)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[76px] left-0 rounded-[12px] top-0 w-[144.047px]" data-name="AppointmentCard">
      <Container26 />
      <Text19 />
    </div>
  );
}

function Container25() {
  return (
    <div className="flex-[1146_0_0] h-[76px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <AppointmentCard3 />
      </div>
    </div>
  );
}

function TimeSlotDropZone4() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[92px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text18 />
        <Container25 />
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">09:30</p>
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text21 />
      </div>
    </div>
  );
}

function TimeSlotDropZone5() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text20 />
        <Container28 />
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">10:00</p>
      </div>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] min-w-px relative text-[#1c2d2b] text-[12px]">Hoàng Văn E</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[15px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#6c7878] text-[10px] top-0 whitespace-nowrap">BS. Minh · Tim mạch</p>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col h-[31px] items-start left-0 top-0 w-[91.063px]" data-name="Container">
      <Paragraph12 />
      <Paragraph13 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M0.5 0.5L6.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[95.06px] size-[12px] top-[2px]" data-name="Button">
      <Icon15 />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute h-[31px] left-[12px] top-[8px] w-[107.063px]" data-name="Container">
      <Container31 />
      <Button13 />
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#fee685] border-solid h-[21px] left-[12px] rounded-[33554400px] top-[45px] w-[67.984px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[15px] left-[8px] text-[#bb4d00] text-[10px] top-[2px] whitespace-nowrap">Chờ duyệt</p>
    </div>
  );
}

function AppointmentCard4() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.15)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[76px] left-0 rounded-[12px] top-0 w-[133.063px]" data-name="AppointmentCard">
      <Container30 />
      <Text23 />
    </div>
  );
}

function Container29() {
  return (
    <div className="flex-[1146_0_0] h-[76px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <AppointmentCard4 />
      </div>
    </div>
  );
}

function TimeSlotDropZone6() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[92px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text22 />
        <Container29 />
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">10:30</p>
      </div>
    </div>
  );
}

function Text25() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container32() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text25 />
      </div>
    </div>
  );
}

function TimeSlotDropZone7() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text24 />
        <Container32 />
      </div>
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">11:00</p>
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container33() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text27 />
      </div>
    </div>
  );
}

function TimeSlotDropZone8() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text26 />
        <Container33 />
      </div>
    </div>
  );
}

function Text28() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">13:30</p>
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text29 />
      </div>
    </div>
  );
}

function TimeSlotDropZone9() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text28 />
        <Container34 />
      </div>
    </div>
  );
}

function Text30() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">14:00</p>
      </div>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] min-w-px relative text-[#1c2d2b] text-[12px]">Vũ Thị F</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[15px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#6c7878] text-[10px] top-0 whitespace-nowrap">BS. Hương · Nhi khoa</p>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex flex-col h-[31px] items-start left-0 top-0 w-[97px]" data-name="Container">
      <Paragraph14 />
      <Paragraph15 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M0.5 0.5L6.5 6.5" id="Vector" stroke="var(--stroke-0, #6C7878)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[101px] size-[12px] top-[2px]" data-name="Button">
      <Icon16 />
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute h-[31px] left-[12px] top-[8px] w-[113px]" data-name="Container">
      <Container37 />
      <Button14 />
    </div>
  );
}

function Text31() {
  return (
    <div className="absolute bg-[#d0fae5] border border-[#a4f4cf] border-solid h-[21px] left-[12px] rounded-[33554400px] top-[45px] w-[60.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[15px] left-[8px] text-[#007a55] text-[10px] top-[2px] whitespace-nowrap">Xác nhận</p>
    </div>
  );
}

function AppointmentCard5() {
  return (
    <div className="absolute bg-white border border-[rgba(22,89,74,0.15)] border-solid drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] h-[76px] left-0 rounded-[12px] top-0 w-[139px]" data-name="AppointmentCard">
      <Container36 />
      <Text31 />
    </div>
  );
}

function Container35() {
  return (
    <div className="flex-[1146_0_0] h-[76px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <AppointmentCard5 />
      </div>
    </div>
  );
}

function TimeSlotDropZone10() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[92px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text30 />
        <Container35 />
      </div>
    </div>
  );
}

function Text32() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">14:30</p>
      </div>
    </div>
  );
}

function Text33() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text33 />
      </div>
    </div>
  );
}

function TimeSlotDropZone11() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text32 />
        <Container38 />
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">15:00</p>
      </div>
    </div>
  );
}

function Text35() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text35 />
      </div>
    </div>
  );
}

function TimeSlotDropZone12() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text34 />
        <Container39 />
      </div>
    </div>
  );
}

function Text36() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">15:30</p>
      </div>
    </div>
  );
}

function Text37() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container40() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text37 />
      </div>
    </div>
  );
}

function TimeSlotDropZone13() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text36 />
        <Container40 />
      </div>
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[24px] relative shrink-0 w-[44px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6c7878] text-[12px] top-[8px] whitespace-nowrap">16:00</p>
      </div>
    </div>
  );
}

function Text39() {
  return (
    <div className="absolute h-[23px] left-0 top-0 w-[94.75px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Plus_Jakarta_Sans:Italic',sans-serif] font-normal italic leading-[15px] left-0 text-[10px] text-[rgba(108,120,120,0.5)] top-[8px] whitespace-nowrap">Kéo lịch hẹn vào đây</p>
    </div>
  );
}

function Container41() {
  return (
    <div className="flex-[1146_0_0] h-[23px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text39 />
      </div>
    </div>
  );
}

function TimeSlotDropZone14() {
  return (
    <div className="bg-[rgba(244,241,235,0.5)] h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="TimeSlotDropZone">
      <div className="content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
        <Text38 />
        <Container41 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[560px] relative shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[6px] items-start pl-[16px] pr-[31px] pt-[16px] relative size-full">
          <TimeSlotDropZone />
          <TimeSlotDropZone1 />
          <TimeSlotDropZone2 />
          <TimeSlotDropZone3 />
          <TimeSlotDropZone4 />
          <TimeSlotDropZone5 />
          <TimeSlotDropZone6 />
          <TimeSlotDropZone7 />
          <TimeSlotDropZone8 />
          <TimeSlotDropZone9 />
          <TimeSlotDropZone10 />
          <TimeSlotDropZone11 />
          <TimeSlotDropZone12 />
          <TimeSlotDropZone13 />
          <TimeSlotDropZone14 />
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-white h-[606px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container13 />
          <Container14 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(22,89,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[658px] items-start relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container12 />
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