// Google Material Icons, Apache 2.0. Converted from MaterialIcons.ttf
// (@expo/vector-icons 15.1.1) to 24-unit SVG paths. See public/licenses/material_icons.txt.
const paths = {
  check: 'M9 16.172L19.594 5.578L21 6.984L9 18.984L3.422 13.406L4.828 12Z',
  palette:
    'M12 2.016Q9.938 2.016 8.133 2.789Q6.328 3.562 4.945 4.945Q3.562 6.328 2.789 8.133Q2.016 9.938 2.016 12Q2.016 14.062 2.789 15.867Q3.562 17.672 4.945 19.055Q6.328 20.438 8.133 21.211Q9.938 21.984 12 21.984Q13.031 21.984 13.758 21.258Q14.484 20.531 14.484 19.5Q14.484 18.562 13.875 17.812Q13.734 17.672 13.734 17.484Q13.734 17.297 13.875 17.156Q14.016 17.016 14.25 17.016L15.984 17.016Q17.672 17.016 19.031 16.195Q20.391 15.375 21.188 14.016Q21.984 12.656 21.984 11.016Q21.984 9.141 21.211 7.5Q20.438 5.859 19.055 4.641Q17.672 3.422 15.867 2.719Q14.062 2.016 12 2.016ZM17.484 12.984Q16.875 12.984 16.43 12.562Q15.984 12.141 15.984 11.484Q15.984 10.875 16.43 10.43Q16.875 9.984 17.484 9.984Q18.141 9.984 18.562 10.43Q18.984 10.875 18.984 11.484Q18.984 12.141 18.562 12.562Q18.141 12.984 17.484 12.984ZM14.484 9Q13.875 9 13.43 8.555Q12.984 8.109 12.984 7.5Q12.984 6.891 13.43 6.445Q13.875 6 14.484 6Q15.141 6 15.562 6.445Q15.984 6.891 15.984 7.5Q15.984 8.109 15.562 8.555Q15.141 9 14.484 9ZM5.016 11.484Q5.016 10.875 5.438 10.43Q5.859 9.984 6.516 9.984Q7.125 9.984 7.57 10.43Q8.016 10.875 8.016 11.484Q8.016 12.141 7.57 12.562Q7.125 12.984 6.516 12.984Q5.859 12.984 5.438 12.562Q5.016 12.141 5.016 11.484ZM11.016 7.5Q11.016 8.109 10.57 8.555Q10.125 9 9.516 9Q8.859 9 8.438 8.555Q8.016 8.109 8.016 7.5Q8.016 6.891 8.438 6.445Q8.859 6 9.516 6Q10.125 6 10.57 6.445Q11.016 6.891 11.016 7.5Z',
  north_east:
    'M9 5.016L9 6.984L15.609 6.984L3.984 18.609L5.391 20.016L17.016 8.391L17.016 15L18.984 15L18.984 5.016Z',
  content_copy:
    'M18.984 21L18.984 6.984L8.016 6.984L8.016 21ZM18.984 5.016Q19.781 5.016 20.391 5.602Q21 6.188 21 6.984L21 21Q21 21.797 20.391 22.406Q19.781 23.016 18.984 23.016L8.016 23.016Q7.219 23.016 6.609 22.406Q6 21.797 6 21L6 6.984Q6 6.188 6.609 5.602Q7.219 5.016 8.016 5.016ZM15.984 0.984L15.984 3L3.984 3L3.984 17.016L2.016 17.016L2.016 3Q2.016 2.203 2.602 1.594Q3.188 0.984 3.984 0.984Z',
}

interface IconDrawing {
  outline: string
  detail: string
}

type IconProps = { size?: number } & (
  { name: keyof typeof paths } | { drawing: IconDrawing; mark: string }
)

export function Icon(props: IconProps) {
  const size = props.size ?? 20
  if ('drawing' in props) {
    return (
      <svg
        className="icon"
        data-mark={props.mark}
        aria-hidden="true"
        focusable="false"
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={props.drawing.outline} />
        <path
          d={props.drawing.detail}
          stroke="var(--mark_detail, currentColor)"
          strokeWidth="2.8"
        />
      </svg>
    )
  }
  return (
    <svg
      className="icon"
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={paths[props.name]} />
    </svg>
  )
}
