import { AgencyContact, AirlineHeading, AirlineWebsite } from "../../components/AirlineDetails";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { buildPageMetadata } from "../../seo";
import { AIRLINES_SEO } from "../../seo-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({
    lang: lang as Locale,
    path: "/airLinesBrief/s7airlines",
    title: AIRLINES_SEO.s7airlines.title,
    description: AIRLINES_SEO.s7airlines.description,
    imageUrl: "/images/s7airlines.webp",
  });
}

const S7Airlines = async ({
  params,
}: {
  params: Promise<{ lang: string }>;
}) => {
  const lang = (await params).lang as Locale;
  if (lang === "en") {
    return (
      <div className="airline-body">
        <div className="airline-article">
          <AirlineHeading title="S7 Airlines" src="/images/s7airlines.webp" />
          <p className="text-primary mb-4">
            S7 Airlines, also known as Siberia Airlines, is a major Russian
            airline headquartered in Novosibirsk. Established in 1957, it
            operates domestic and international flights to over 150 destinations
            across Europe, Asia, and the Middle East.
          </p>
          <h2 className="text-2xl font-bold mb-2">History</h2>
          <p className="text-primary mb-4">
            S7 Airlines was founded in 1957 and has grown to become one of
            Russias leading airlines. The airline joined the oneworld alliance
            in 2010, enhancing its global reach and connectivity.
          </p>
          <h2 className="text-2xl font-bold mb-2">Fleet</h2>
          <p className="text-primary mb-4">
            The airlines fleet includes a mix of modern Airbus and Boeing
            aircraft, such as the Airbus A320, Airbus A321, and Boeing 737. S7
            Airlines is known for maintaining a young and efficient fleet.
          </p>
          <h2 className="text-2xl font-bold mb-2">Destinations</h2>
          <p className="text-primary mb-4">
            S7 Airlines serves a wide range of destinations across Europe, Asia,
            and the Middle East. Key destinations include Moscow, Saint
            Petersburg, Beijing, Bangkok, Dubai, and Tokyo.
          </p>
          <h2 className="text-2xl font-bold mb-2">Services</h2>
          <p className="text-primary mb-4">
            The airline offers a variety of services to ensure a high-quality
            travel experience. This includes in-flight entertainment, meal
            options, and comfortable seating. Business Class passengers enjoy
            additional perks such as lie-flat seats, premium dining, and
            exclusive lounge access.
          </p>
          <h2 className="text-2xl font-bold mb-2">In-Flight Experience</h2>
          <p className="text-primary mb-4">
            Passengers can enjoy a state-of-the-art in-flight entertainment
            system with a wide selection of movies, TV shows, music, and games.
            The airline also offers Wi-Fi on many of its flights, enabling
            passengers to stay connected.
          </p>
          <h2 className="text-2xl font-bold mb-2">Frequent Flyer Program</h2>
          <p className="text-primary mb-4">
            S7 Airlines frequent flyer program, S7 Priority, rewards loyal
            customers with miles that can be redeemed for flights, upgrades, and
            other benefits. Members enjoy perks such as priority check-in, extra
            baggage allowance, and access to exclusive lounges.
          </p>
          <h2 className="text-2xl font-bold mb-2">
            Booking and Customer Service
          </h2>
          <p className="text-primary mb-4">
            Booking flights with S7 Airlines is easy through their official
            website, mobile app, and authorized travel agents. The customer
            service team is available to assist with reservations, inquiries,
            and special requests. The airline also offers convenient online
            check-in and mobile boarding pass options.
          </p>
          <h2 className="text-2xl font-bold mb-2">
            Corporate Social Responsibility
          </h2>
          <p className="text-primary mb-4">
            S7 Airlines is committed to sustainable practices and supporting
            local communities. The airline engages in various CSR initiatives,
            including environmental conservation efforts, education programs,
            and charitable partnerships.
          </p>
          <h2 className="text-2xl font-bold mb-2">Contact Information</h2>
          <AgencyContact lang={lang} />

          <div>
            <h2 className="text-2xl font-bold mb-4">Airline Information</h2>
            <table className="w-full text-start text-primary">
              <tbody>
                <tr className="border-b">
                  <th scope="row">IATA Code</th>
                  <td className="py-2">S7</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">ICAO Code</th>
                  <td className="py-2">SBI</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Main Company</th>
                  <td className="py-2">S7 Airlines</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Company Headquarters</th>
                  <td className="py-2">Novosibirsk, Russia</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Number of destinations</th>
                  <td className="py-2">150 destinations</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Year of operation</th>
                  <td className="py-2">1992</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Slogan</th>
                  <td className="py-2">Flying in the Name of Love</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Alliances</th>
                  <td className="py-2">Suspended from Oneworld (April 2022)</td>
                </tr>
                <AirlineWebsite lang={lang} href="https://www.s7.ru" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (lang === "ar") {
    return (
      <div className="airline-body">
        <div className="airline-article">
          <AirlineHeading title="خطوط إس 7 الجوية" src="/images/s7airlines.webp" />
          <p className="text-primary mb-4">
            خطوط إس 7 الجوية، والمعروفة أيضًا باسم خطوط سيبيريا الجوية، هي شركة
            طيران روسية كبرى مقرها في نوفوسيبيرسك. تأسست في عام 1957، وتدير
            رحلات داخلية ودولية إلى أكثر من 150 وجهة عبر أوروبا وآسيا والشرق
            الأوسط.
          </p>
          <h2 className="text-2xl font-bold mb-2">التاريخ</h2>
          <p className="text-primary mb-4">
            تأسست خطوط إس 7 الجوية في عام 1957 ونمت لتصبح واحدة من الشركات
            الرائدة في روسيا. انضمت الشركة إلى تحالف ون وورلد في عام 2010، مما
            عزز من وصولها واتصالها العالمي.
          </p>
          <h2 className="text-2xl font-bold mb-2">الأسطول</h2>
          <p className="text-primary mb-4">
            يتكون أسطول الشركة من مزيج من طائرات إيرباص وبوينغ الحديثة، مثل
            إيرباص A320، إيرباص A321، وبوينغ 737. تشتهر خطوط إس 7 الجوية بالحفاظ
            على أسطول شاب وفعال.
          </p>
          <h2 className="text-2xl font-bold mb-2">الوجهات</h2>
          <p className="text-primary mb-4">
            تخدم خطوط إس 7 الجوية مجموعة واسعة من الوجهات عبر أوروبا وآسيا
            والشرق الأوسط. تشمل الوجهات الرئيسية موسكو، سانت بطرسبرغ، بكين،
            بانكوك، دبي وطوكيو.
          </p>
          <h2 className="text-2xl font-bold mb-2">الخدمات</h2>
          <p className="text-primary mb-4">
            تقدم الشركة مجموعة متنوعة من الخدمات لضمان تجربة سفر عالية الجودة.
            يتضمن ذلك الترفيه على متن الطائرة، خيارات الوجبات، والمقاعد المريحة.
            يتمتع ركاب درجة رجال الأعمال بمزايا إضافية مثل المقاعد المسطحة،
            الطعام الفاخر، والوصول إلى الصالات الحصرية.
          </p>
          <h2 className="text-2xl font-bold mb-2">تجربة السفر</h2>
          <p className="text-primary mb-4">
            يمكن للركاب الاستمتاع بنظام ترفيه حديث على متن الطائرة مع مجموعة
            واسعة من الأفلام، البرامج التلفزيونية، الموسيقى، والألعاب. توفر
            الشركة أيضًا خدمة الواي فاي على العديد من رحلاتها، مما يتيح للركاب
            البقاء متصلين.
          </p>
          <h2 className="text-2xl font-bold mb-2">برنامج الولاء</h2>
          <p className="text-primary mb-4">
            برنامج الولاء من خطوط إس 7 الجوية، S7 Priority، يكافئ العملاء
            المخلصين بالأميال التي يمكن استبدالها برحلات جوية، ترقيات، ومزايا
            أخرى. يتمتع الأعضاء بمزايا مثل أولوية تسجيل الدخول، وزن أمتعة إضافي،
            والوصول إلى الصالات الحصرية.
          </p>
          <h2 className="text-2xl font-bold mb-2">الحجز وخدمة العملاء</h2>
          <p className="text-primary mb-4">
            يمكن حجز الرحلات مع خطوط إس 7 الجوية بسهولة عبر موقعها الرسمي،
            التطبيق المحمول، والوكلاء المعتمدين. فريق خدمة العملاء متاح للمساعدة
            في الحجوزات، الاستفسارات، والطلبات الخاصة. توفر الشركة أيضًا خدمة
            تسجيل الدخول عبر الإنترنت وخيارات بطاقة الصعود المحمولة.
          </p>
          <h2 className="text-2xl font-bold mb-2">المسؤولية الاجتماعية</h2>
          <p className="text-primary mb-4">
            تلتزم خطوط إس 7 الجوية بالممارسات المستدامة ودعم المجتمعات المحلية.
            تشارك الشركة في مبادرات المسؤولية الاجتماعية المختلفة، بما في ذلك
            جهود الحفاظ على البيئة، برامج التعليم، والشراكات الخيرية.
          </p>
          <h2 className="text-2xl font-bold mb-2">معلومات الاتصال</h2>
          <AgencyContact lang={lang} />

          <div>
            <h2 className="text-2xl font-bold mb-4">معلومات عن شركة الطيران</h2>
            <table className="w-full text-start text-primary">
              <tbody>
                <tr className="border-b">
                  <th scope="row">رمز إياتا</th>
                  <td className="py-2">S7</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">رمز إيكاو</th>
                  <td className="py-2">SBI</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">الشركة الرئيسية</th>
                  <td className="py-2">S7 Airlines</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">مقر الشركة</th>
                  <td className="py-2">نوفوسيبيرسك، روسيا</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">عدد الوجهات</th>
                  <td className="py-2">150 وجهة</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">سنة التشغيل</th>
                  <td className="py-2">1992</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">الشعار</th>
                  <td className="py-2">الطيران باسم الحب</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">التحالفات</th>
                  <td className="py-2">معلّقة من تحالف عالم واحد (نيسان 2022)</td>
                </tr>
                <AirlineWebsite lang={lang} href="https://www.s7.ru" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (lang === "ru") {
    return (
      <div className="airline-body">
        <div className="airline-article">
          <AirlineHeading title="Авиакомпания S7" src="/images/s7airlines.webp" />
          <p className="text-primary mb-4">
            Авиакомпания S7, также известная как Сибирь, является крупной
            российской авиакомпанией со штаб-квартирой в Новосибирске.
            Основанная в 1957 году, она выполняет внутренние и международные
            рейсы более чем в 150 пунктов назначения в Европе, Азии и на Ближнем
            Востоке.
          </p>
          <h2 className="text-2xl font-bold mb-2">История</h2>
          <p className="text-primary mb-4">
            Авиакомпания S7 была основана в 1957 году и с тех пор выросла и
            стала одной из ведущих авиакомпаний России. Авиакомпания
            присоединилась к альянсу oneworld в 2010 году, что улучшило ее
            глобальную связанность.
          </p>
          <h2 className="text-2xl font-bold mb-2">Флот</h2>
          <p className="text-primary mb-4">
            Флот авиакомпании состоит из современных самолетов Airbus и Boeing,
            таких как Airbus A320, Airbus A321 и Boeing 737. S7 Airlines
            известна поддержанием молодого и эффективного флота.
          </p>
          <h2 className="text-2xl font-bold mb-2">Пункты назначения</h2>
          <p className="text-primary mb-4">
            Авиакомпания S7 обслуживает широкий спектр направлений в Европе,
            Азии и на Ближнем Востоке. Основные направления включают Москву,
            Санкт-Петербург, Пекин, Бангкок, Дубай и Токио.
          </p>
          <h2 className="text-2xl font-bold mb-2">Услуги</h2>
          <p className="text-primary mb-4">
            Авиакомпания предлагает различные услуги для обеспечения высокого
            качества путешествий. Это включает в себя развлекательные программы
            на борту, варианты питания и удобные сиденья. Пассажиры
            бизнес-класса пользуются дополнительными удобствами, такими как
            раскладывающиеся сиденья, премиальное питание и доступ в
            эксклюзивные залы ожидания.
          </p>
          <h2 className="text-2xl font-bold mb-2">Опыт полета</h2>
          <p className="text-primary mb-4">
            Пассажиры могут наслаждаться современными развлекательными системами
            на борту с широким выбором фильмов, телешоу, музыки и игр.
            Авиакомпания также предоставляет Wi-Fi на многих своих рейсах,
            позволяя пассажирам оставаться на связи.
          </p>
          <h2 className="text-2xl font-bold mb-2">Программа лояльности</h2>
          <p className="text-primary mb-4">
            Программа лояльности авиакомпании S7, S7 Priority, вознаграждает
            лояльных клиентов милями, которые можно обменять на билеты, апгрейды
            и другие преимущества. Участники пользуются такими привилегиями, как
            приоритетная регистрация, дополнительный багаж и доступ в
            эксклюзивные залы ожидания.
          </p>
          <h2 className="text-2xl font-bold mb-2">
            Бронирование и обслуживание клиентов
          </h2>
          <p className="text-primary mb-4">
            Бронирование рейсов с авиакомпанией S7 легко осуществляется через их
            официальный сайт, мобильное приложение и авторизованных
            туристических агентов. Команда обслуживания клиентов доступна для
            помощи с бронированием, запросами и специальными запросами.
            Авиакомпания также предлагает удобные варианты онлайн-регистрации и
            мобильные посадочные талоны.
          </p>
          <h2 className="text-2xl font-bold mb-2">
            Корпоративная социальная ответственность
          </h2>
          <p className="text-primary mb-4">
            Авиакомпания S7 стремится к устойчивым практикам и поддержке местных
            сообществ. Авиакомпания участвует в различных инициативах КСО,
            включая усилия по сохранению окружающей среды, образовательные
            программы и благотворительные партнерства.
          </p>
          <h2 className="text-2xl font-bold mb-2">Контактная информация</h2>
          <AgencyContact lang={lang} />

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Информация об авиакомпании
            </h2>
            <table className="w-full text-start text-primary">
              <tbody>
                <tr className="border-b">
                  <th scope="row">Код IATA</th>
                  <td className="py-2">S7</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Код ICAO</th>
                  <td className="py-2">SBI</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Основная компания</th>
                  <td className="py-2">S7 Airlines</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Штаб-квартира компании</th>
                  <td className="py-2">Новосибирск, Россия</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Количество направлений</th>
                  <td className="py-2">150 направлений</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Год основания</th>
                  <td className="py-2">1992</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Слоган</th>
                  <td className="py-2">Летаем во имя любви</td>
                </tr>
                <tr className="border-b">
                  <th scope="row">Альянсы</th>
                  <td className="py-2">Приостановлено в Oneworld (апрель 2022)</td>
                </tr>
                <AirlineWebsite lang={lang} href="https://www.s7.ru" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }
};
export default S7Airlines;
