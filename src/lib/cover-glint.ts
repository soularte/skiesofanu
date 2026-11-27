export function sweepCoverGlint(element: HTMLElement, duration: number) {
  return element.animate([
    { backgroundPosition: '100% center', opacity: 0 },
    { opacity: 1, offset: .18 },
    { opacity: 1, offset: .82 },
    { backgroundPosition: '0% center', opacity: 0 },
  ], { duration, delay: 120, easing: 'ease-out' });
}
