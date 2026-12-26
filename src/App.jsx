import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import NextjsHome from './pages/NextjsHome';
import GenAIHome from './pages/GenAIHome';
import GenAIStudyNotes from './pages/GenAIStudyNotes';
import PythonHome from './pages/PythonHome';
import AwsHome from './pages/AwsHome';
import AppsecHome from './pages/AppsecHome';
import JavaHome from './pages/JavaHome';
import DevopsHome from './pages/DevopsHome';
import K8sHome from './pages/K8sHome';
import InterviewHome from './pages/InterviewHome';
import MobileHome from './pages/MobileHome';
import Chapter from './pages/Chapter';
import Day000, { Day000Mon, Day000Tue } from './pages/Day000';
import Day001 from './pages/Day001';
import Day002 from './pages/Day002';
import Day003 from './pages/Day003';
import Day004 from './pages/Day004';
import Day005 from './pages/Day005';
import Day006 from './pages/Day006';
import Day007 from './pages/Day007';
import Day008 from './pages/Day008';
import Day009 from './pages/Day009';
import Day010 from './pages/Day010';
import Day011 from './pages/Day011';
import Day012 from './pages/Day012';
import Day013 from './pages/Day013';
import Day014 from './pages/Day014';
import Day015 from './pages/Day015';
import Day016 from './pages/Day016';
import Day017 from './pages/Day017';
import GenaiDay01 from './pages/GenaiDay01';
import GenaiDay02 from './pages/GenaiDay02';
import GenaiDay03 from './pages/GenaiDay03';
import GenaiDay04 from './pages/GenaiDay04';
import GenaiDay05 from './pages/GenaiDay05';
import GenaiDay06 from './pages/GenaiDay06';
import GenaiDay07 from './pages/GenaiDay07';
import GenaiDay08 from './pages/GenaiDay08';
import GenaiDay09 from './pages/GenaiDay09';
import GenaiDay10 from './pages/GenaiDay10';
import GenaiDay11 from './pages/GenaiDay11';
import GenaiDay12 from './pages/GenaiDay12';
import GenaiDay13 from './pages/GenaiDay13';
import GenaiDay14 from './pages/GenaiDay14';
import GenaiDay15 from './pages/GenaiDay15';
import GenaiDay16 from './pages/GenaiDay16';
import GenaiDay17 from './pages/GenaiDay17';
import GenaiDay18 from './pages/GenaiDay18';
import GenaiDay19 from './pages/GenaiDay19';
import GenaiDay20 from './pages/GenaiDay20';
import GenaiDay21 from './pages/GenaiDay21';
import GenaiDay22 from './pages/GenaiDay22';
import GenaiDay23 from './pages/GenaiDay23';
import GenaiDay24 from './pages/GenaiDay24';
import GenaiDay25 from './pages/GenaiDay25';
import GenaiDay26 from './pages/GenaiDay26';
import GenaiDay27 from './pages/GenaiDay27';
import GenaiDay28 from './pages/GenaiDay28';
import GenaiDay29 from './pages/GenaiDay29';
import GenaiDay30 from './pages/GenaiDay30';
import GenaiDay31 from './pages/GenaiDay31';
import GenaiDay32 from './pages/GenaiDay32';
import GenaiDay33 from './pages/GenaiDay33';
import GenaiDay34 from './pages/GenaiDay34';
import GenaiDay35 from './pages/GenaiDay35';
import GenaiDay36 from './pages/GenaiDay36';
import GenaiDay37 from './pages/GenaiDay37';
import GenaiDay38 from './pages/GenaiDay38';
import GenaiDay39 from './pages/GenaiDay39';
import GenaiDay51 from './pages/GenaiDay51';
import GenaiDay52 from './pages/GenaiDay52';
import GenaiDay53 from './pages/GenaiDay53';
import GenaiDay54 from './pages/GenaiDay54';
import GenaiDay55 from './pages/GenaiDay55';
import GenaiDay56 from './pages/GenaiDay56';
import GenaiDay57 from './pages/GenaiDay57';
import GenaiDay58 from './pages/GenaiDay58';
import GenaiDay59 from './pages/GenaiDay59';
import GenaiDay60 from './pages/GenaiDay60';
import GenaiDay71 from './pages/GenaiDay71';
import GenaiDay72 from './pages/GenaiDay72';
import GenaiDay73 from './pages/GenaiDay73';
import GenaiDay74 from './pages/GenaiDay74';
import GenaiDay75 from './pages/GenaiDay75';
import GenaiDay106 from './pages/GenaiDay106';
import GenaiDay107 from './pages/GenaiDay107';
import GenaiDay108 from './pages/GenaiDay108';
import GenaiDay109 from './pages/GenaiDay109';
import GenaiDay110 from './pages/GenaiDay110';
import GenaiDay136 from './pages/GenaiDay136';
import GenaiDay137 from './pages/GenaiDay137';
import GenaiDay138 from './pages/GenaiDay138';
import GenaiDay139 from './pages/GenaiDay139';
import GenaiDay140 from './pages/GenaiDay140';
import Day018 from './pages/Day018';
import Day019 from './pages/Day019';
import Day020 from './pages/Day020';
import Day021 from './pages/Day021';
import Day022 from './pages/Day022';
import Day023 from './pages/Day023';
import Day024 from './pages/Day024';
import Day025 from './pages/Day025';
import Day026 from './pages/Day026';
import Day027 from './pages/Day027';
import Day028 from './pages/Day028';
import Day029 from './pages/Day029';
import Day030 from './pages/Day030';
import Day031 from './pages/Day031';
import Day032 from './pages/Day032';
import Day033 from './pages/Day033';
import Day034 from './pages/Day034';
import Day035 from './pages/Day035';
import Day036 from './pages/Day036';
import Day037 from './pages/Day037';
import Day038 from './pages/Day038';
import Day039 from './pages/Day039';
import Day040 from './pages/Day040';
import Day041 from './pages/Day041';
import Day042 from './pages/Day042';
import Day043 from './pages/Day043';
import Day044 from './pages/Day044';
import Day045 from './pages/Day045';
import Day046 from './pages/Day046';
import Day047 from './pages/Day047';
import Day048 from './pages/Day048';
import Day049 from './pages/Day049';
import Day050 from './pages/Day050';
import Day051 from './pages/Day051';
import Day052 from './pages/Day052';
import Day053 from './pages/Day053';
import Day054 from './pages/Day054';
import Day055 from './pages/Day055';
import Day056 from './pages/Day056';
import Day057 from './pages/Day057';
import Day058 from './pages/Day058';
import Day059 from './pages/Day059';
import Day060 from './pages/Day060';
import Day061 from './pages/Day061';
import Day062 from './pages/Day062';
import Day063 from './pages/Day063';
import Day064 from './pages/Day064';
import Day065 from './pages/Day065';
import Day066 from './pages/Day066';
import Day067 from './pages/Day067';
import Day068 from './pages/Day068';
import Day069 from './pages/Day069';
import Day070 from './pages/Day070';
import Day071 from './pages/Day071';
import Day072 from './pages/Day072';
import Day073 from './pages/Day073';
import Day074 from './pages/Day074';
import Day075 from './pages/Day075';
import Day076 from './pages/Day076';
import Day077 from './pages/Day077';
import Day078 from './pages/Day078';
import Day079 from './pages/Day079';
import Day080 from './pages/Day080';
import Day081 from './pages/Day081';
import Day082 from './pages/Day082';
import Day083 from './pages/Day083';
import Day084 from './pages/Day084';
import Day085 from './pages/Day085';
import Day086 from './pages/Day086';
import Day087 from './pages/Day087';
import Day088 from './pages/Day088';
import Day089 from './pages/Day089';
import Day090 from './pages/Day090';
import Day091 from './pages/Day091';
import Day092 from './pages/Day092';
import Day093 from './pages/Day093';
import Day094 from './pages/Day094';
import Day095 from './pages/Day095';
import Day096 from './pages/Day096';
import Day097 from './pages/Day097';
import Day098 from './pages/Day098';
import Day099 from './pages/Day099';
import Day100 from './pages/Day100';
import Day101 from './pages/Day101';
import Day102 from './pages/Day102';
import Day103 from './pages/Day103';
import Day104 from './pages/Day104';
import Day105 from './pages/Day105';
import Day106 from './pages/Day106';
import Day107 from './pages/Day107';
import Day108 from './pages/Day108';
import Day109 from './pages/Day109';
import Day110 from './pages/Day110';
import Day111 from './pages/Day111';
import Day112 from './pages/Day112';
import Day113 from './pages/Day113';
import Day114 from './pages/Day114';
import Day115 from './pages/Day115';
import Day116 from './pages/Day116';
import Day117 from './pages/Day117';
import Day118 from './pages/Day118';
import Day119 from './pages/Day119';
import Day120 from './pages/Day120';
import Day121 from './pages/Day121';
import Day122 from './pages/Day122';
import Day123 from './pages/Day123';
import Day124 from './pages/Day124';
import Day125 from './pages/Day125';
import Day126 from './pages/Day126';
import Day127 from './pages/Day127';
import Day128 from './pages/Day128';
import Day129 from './pages/Day129';
import Day130 from './pages/Day130';
import Day131 from './pages/Day131';
import Day132 from './pages/Day132';
import Day133 from './pages/Day133';
import Day134 from './pages/Day134';
import Day135 from './pages/Day135';
import Day136 from './pages/Day136';
import Day137 from './pages/Day137';
import Day138 from './pages/Day138';
import Day139 from './pages/Day139';
import Day140 from './pages/Day140';
import Day141 from './pages/Day141';
import Day142 from './pages/Day142';
import Day143 from './pages/Day143';
import Day144 from './pages/Day144';
import Day145 from './pages/Day145';
import Day146 from './pages/Day146';
import Day147 from './pages/Day147';
import Day148 from './pages/Day148';
import Day149 from './pages/Day149';
import Day150 from './pages/Day150';
import Day151 from './pages/Day151';
import Day152 from './pages/Day152';
import Day153 from './pages/Day153';
import Day154 from './pages/Day154';
import Day155 from './pages/Day155';
import Day156 from './pages/Day156';
import Day157 from './pages/Day157';
import Day158 from './pages/Day158';
import Day159 from './pages/Day159';
import Day160 from './pages/Day160';
import Day161 from './pages/Day161';
import Day162 from './pages/Day162';
import Day163 from './pages/Day163';
import Day164 from './pages/Day164';
import Day165 from './pages/Day165';
import Day166 from './pages/Day166';
import Day167 from './pages/Day167';
import Day168 from './pages/Day168';
import Day169 from './pages/Day169';
import Day170 from './pages/Day170';
import Day171 from './pages/Day171';
import Day172 from './pages/Day172';
import Day173 from './pages/Day173';
import Day174 from './pages/Day174';
import Day175 from './pages/Day175';
import Day176 from './pages/Day176';
import Day177 from './pages/Day177';
import Day178 from './pages/Day178';
import Day179 from './pages/Day179';
import Day180 from './pages/Day180';
import Day181 from './pages/Day181';
import Day182 from './pages/Day182';
import Day183 from './pages/Day183';
import Day184 from './pages/Day184';
import Day185 from './pages/Day185';
import Day186 from './pages/Day186';
import Day187 from './pages/Day187';
import Day188 from './pages/Day188';
import Day189 from './pages/Day189';
import Day190 from './pages/Day190';
import Day191 from './pages/Day191';
import Day192 from './pages/Day192';
import Day193 from './pages/Day193';
import Day194 from './pages/Day194';
import Day195 from './pages/Day195';
import Day196 from './pages/Day196';
import Day197 from './pages/Day197';
import Day198 from './pages/Day198';
import Day199 from './pages/Day199';
import Day200 from './pages/Day200';
import Day201 from './pages/Day201';
import Day202 from './pages/Day202';
import Day203 from './pages/Day203';
import Day204 from './pages/Day204';
import Day205 from './pages/Day205';
import Day206 from './pages/Day206';
import Day207 from './pages/Day207';
import Day208 from './pages/Day208';
import Day209 from './pages/Day209';
import Day210 from './pages/Day210';
import Day211 from './pages/Day211';
import Day212 from './pages/Day212';
import Day213 from './pages/Day213';
import Day214 from './pages/Day214';
import Day215 from './pages/Day215';
import Day216 from './pages/Day216';
import Day217 from './pages/Day217';
import Day218 from './pages/Day218';
import Day219 from './pages/Day219';
import Day220 from './pages/Day220';
import Day221 from './pages/Day221';
import Day222 from './pages/Day222';
import Day223 from './pages/Day223';
import Day224 from './pages/Day224';
import Day225 from './pages/Day225';
import Day226 from './pages/Day226';
import Day227 from './pages/Day227';
import Day228 from './pages/Day228';
import Day229 from './pages/Day229';
import Day230 from './pages/Day230';
import AgenticDay01 from './pages/AgenticDay01';
import AgenticDay02 from './pages/AgenticDay02';
import AgenticDay03 from './pages/AgenticDay03';
import AgenticDay04 from './pages/AgenticDay04';
import AgenticDay05 from './pages/AgenticDay05';
import AgenticDay06 from './pages/AgenticDay06';
import AgenticDay07 from './pages/AgenticDay07';
import AgenticDay08 from './pages/AgenticDay08';
import AgenticDay09 from './pages/AgenticDay09';
import AgenticDay10 from './pages/AgenticDay10';
import AgenticDay11 from './pages/AgenticDay11';
import AgenticDay12 from './pages/AgenticDay12';
import AgenticDay13 from './pages/AgenticDay13';
import AgenticDay14 from './pages/AgenticDay14';
import AgenticDay15 from './pages/AgenticDay15';
import AgenticDay16 from './pages/AgenticDay16';
import AgenticDay17 from './pages/AgenticDay17';
import AgenticDay18 from './pages/AgenticDay18';
import AgenticDay19 from './pages/AgenticDay19';
import AgenticDay20 from './pages/AgenticDay20';
import AgenticDay21 from './pages/AgenticDay21';
import AgenticDay22 from './pages/AgenticDay22';
import AgenticDay23 from './pages/AgenticDay23';
import AgenticDay24 from './pages/AgenticDay24';
import AgenticDay25 from './pages/AgenticDay25';
import AgenticDay26 from './pages/AgenticDay26';
import AgenticDay27 from './pages/AgenticDay27';
import AgenticDay28 from './pages/AgenticDay28';
import AgenticDay29 from './pages/AgenticDay29';
import AgenticDay30 from './pages/AgenticDay30';
import AgenticDay31 from './pages/AgenticDay31';
import AgenticDay32 from './pages/AgenticDay32';
import AgenticDay33 from './pages/AgenticDay33';
import AgenticDay34 from './pages/AgenticDay34';
import AgenticDay35 from './pages/AgenticDay35';
import AgenticDay36 from './pages/AgenticDay36';
import AgenticDay37 from './pages/AgenticDay37';
import AgenticDay38 from './pages/AgenticDay38';
import AgenticDay39 from './pages/AgenticDay39';
import AgenticDay40 from './pages/AgenticDay40';
import AgenticDay41 from './pages/AgenticDay41';
import AgenticDay42 from './pages/AgenticDay42';
import AgenticDay43 from './pages/AgenticDay43';
import AgenticDay44 from './pages/AgenticDay44';
import AgenticDay45 from './pages/AgenticDay45';
import AgenticDay46 from './pages/AgenticDay46';
import AgenticDay47 from './pages/AgenticDay47';
import AgenticDay48 from './pages/AgenticDay48';
import AgenticDay49 from './pages/AgenticDay49';
import AgenticDay50 from './pages/AgenticDay50';
import AgenticDay51 from './pages/AgenticDay51';
import AgenticDay52 from './pages/AgenticDay52';
import AgenticDay53 from './pages/AgenticDay53';
import AgenticDay54 from './pages/AgenticDay54';
import AgenticDay55 from './pages/AgenticDay55';
import AgenticDay56 from './pages/AgenticDay56';
import AgenticDay57 from './pages/AgenticDay57';
import AgenticDay58 from './pages/AgenticDay58';
import AgenticDay59 from './pages/AgenticDay59';
import AgenticDay60 from './pages/AgenticDay60';
import AgenticDay61 from './pages/AgenticDay61';
import AgenticDay66 from './pages/AgenticDay66';
import AgenticDay67 from './pages/AgenticDay67';
import AgenticDay68 from './pages/AgenticDay68';
import AgenticDay69 from './pages/AgenticDay69';
import AgenticDay70 from './pages/AgenticDay70';
import AgenticDay62 from './pages/AgenticDay62';
import AgenticDay63 from './pages/AgenticDay63';
import AgenticDay64 from './pages/AgenticDay64';
import AgenticDay65 from './pages/AgenticDay65';
import AgenticDay71 from './pages/AgenticDay71';
import AgenticDay72 from './pages/AgenticDay72';
import AgenticDay73 from './pages/AgenticDay73';
import AgenticDay74 from './pages/AgenticDay74';
import AgenticDay75 from './pages/AgenticDay75';
import AgenticDay76 from './pages/AgenticDay76';
import AgenticDay77 from './pages/AgenticDay77';
import AgenticDay78 from './pages/AgenticDay78';
import AgenticDay79 from './pages/AgenticDay79';
import AgenticDay80 from './pages/AgenticDay80';
import AgenticDay81 from './pages/AgenticDay81';
import AgenticDay82 from './pages/AgenticDay82';
import AgenticDay83 from './pages/AgenticDay83';
import AgenticDay86 from './pages/AgenticDay86';
import AgenticDay87 from './pages/AgenticDay87';
import AgenticDay88 from './pages/AgenticDay88';
import AgenticDay89 from './pages/AgenticDay89';
import AgenticDay90 from './pages/AgenticDay90';
import AgenticDay84 from './pages/AgenticDay84';
import AgenticDay85 from './pages/AgenticDay85';
import AgenticDay91 from './pages/AgenticDay91';
import AgenticDay92 from './pages/AgenticDay92';
import AgenticDay93 from './pages/AgenticDay93';
import AgenticDay94 from './pages/AgenticDay94';
import AgenticDay95 from './pages/AgenticDay95';
import AgenticDay96 from './pages/AgenticDay96';
import AgenticDay97 from './pages/AgenticDay97';
import AgenticDay98 from './pages/AgenticDay98';
import AgenticDay99 from './pages/AgenticDay99';
import AgenticDay100 from './pages/AgenticDay100';
import AgenticDay106 from './pages/AgenticDay106';
import AgenticDay107 from './pages/AgenticDay107';
import AgenticDay108 from './pages/AgenticDay108';
import AgenticDay109 from './pages/AgenticDay109';
import AgenticDay110 from './pages/AgenticDay110';
import AgenticDay111 from './pages/AgenticDay111';
import AgenticDay112 from './pages/AgenticDay112';
import AgenticDay113 from './pages/AgenticDay113';
import AgenticDay114 from './pages/AgenticDay114';
import AgenticDay115 from './pages/AgenticDay115';
import AgenticDay101 from './pages/AgenticDay101';
import AgenticDay102 from './pages/AgenticDay102';
import AgenticDay103 from './pages/AgenticDay103';
import AgenticDay104 from './pages/AgenticDay104';
import AgenticDay105 from './pages/AgenticDay105';
import AgenticDay116 from './pages/AgenticDay116';
import AgenticDay117 from './pages/AgenticDay117';
import AgenticDay118 from './pages/AgenticDay118';
import AgenticDay119 from './pages/AgenticDay119';
import AgenticDay120 from './pages/AgenticDay120';
import AgenticDay121 from './pages/AgenticDay121';
import AgenticDay122 from './pages/AgenticDay122';
import AgenticDay123 from './pages/AgenticDay123';
import AgenticDay124 from './pages/AgenticDay124';
import AgenticDay125 from './pages/AgenticDay125';
import AgenticDay126 from './pages/AgenticDay126';
import AgenticDay127 from './pages/AgenticDay127';
import AgenticDay128 from './pages/AgenticDay128';
import AgenticDay129 from './pages/AgenticDay129';
import AgenticDay130 from './pages/AgenticDay130';
import AgenticDay131 from './pages/AgenticDay131';
import AgenticDay132 from './pages/AgenticDay132';
import AgenticDay133 from './pages/AgenticDay133';
import AgenticDay134 from './pages/AgenticDay134';
import AgenticDay135 from './pages/AgenticDay135';
import AgenticDay136 from './pages/AgenticDay136';
import AgenticDay137 from './pages/AgenticDay137';
import AgenticDay138 from './pages/AgenticDay138';
import AgenticDay139 from './pages/AgenticDay139';
import AgenticDay140 from './pages/AgenticDay140';
import AgenticDay141 from './pages/AgenticDay141';
import AgenticDay142 from './pages/AgenticDay142';
import AgenticDay143 from './pages/AgenticDay143';
import AgenticDay144 from './pages/AgenticDay144';
import AgenticDay145 from './pages/AgenticDay145';
import AgenticDay146 from './pages/AgenticDay146';
import AgenticDay147 from './pages/AgenticDay147';
import AgenticDay148 from './pages/AgenticDay148';
import AgenticDay149 from './pages/AgenticDay149';
import AgenticDay150 from './pages/AgenticDay150';
import AgenticDay151 from './pages/AgenticDay151';
import AgenticDay152 from './pages/AgenticDay152';
import AgenticDay153 from './pages/AgenticDay153';
import AgenticDay154 from './pages/AgenticDay154';
import AgenticDay155 from './pages/AgenticDay155';
import AgenticDay156 from './pages/AgenticDay156';
import AgenticDay157 from './pages/AgenticDay157';
import AgenticDay158 from './pages/AgenticDay158';
import AgenticDay159 from './pages/AgenticDay159';
import AgenticDay160 from './pages/AgenticDay160';
import AgenticDay161 from './pages/AgenticDay161';
import AgenticDay162 from './pages/AgenticDay162';
import AgenticDay163 from './pages/AgenticDay163';
import AgenticDay164 from './pages/AgenticDay164';
import AgenticDay165 from './pages/AgenticDay165';
import AgenticDay166 from './pages/AgenticDay166';
import AgenticDay167 from './pages/AgenticDay167';
import AgenticDay168 from './pages/AgenticDay168';
import AgenticDay169 from './pages/AgenticDay169';
import AgenticDay170 from './pages/AgenticDay170';
import AgenticDay171 from './pages/AgenticDay171';
import AgenticDay172 from './pages/AgenticDay172';
import AgenticDay173 from './pages/AgenticDay173';
import AgenticDay174 from './pages/AgenticDay174';
import AgenticDay175 from './pages/AgenticDay175';
import AgenticDay176 from './pages/AgenticDay176';
import AgenticDay177 from './pages/AgenticDay177';
import AgenticDay178 from './pages/AgenticDay178';
import AgenticDay179 from './pages/AgenticDay179';
import AgenticDay180 from './pages/AgenticDay180';
import AgenticDay181 from './pages/AgenticDay181';
import AgenticDay182 from './pages/AgenticDay182';
import AgenticDay183 from './pages/AgenticDay183';
import AgenticDay184 from './pages/AgenticDay184';
import AgenticDay185 from './pages/AgenticDay185';
import AgenticDay186 from './pages/AgenticDay186';
import AgenticDay187 from './pages/AgenticDay187';
import AgenticDay188 from './pages/AgenticDay188';
import AgenticDay189 from './pages/AgenticDay189';
import AgenticDay190 from './pages/AgenticDay190';
import AgenticDay191 from './pages/AgenticDay191';
import AgenticDay192 from './pages/AgenticDay192';
import AgenticDay193 from './pages/AgenticDay193';
import AgenticDay194 from './pages/AgenticDay194';
import AgenticDay195 from './pages/AgenticDay195';
import AgenticDay196 from './pages/AgenticDay196';
import AgenticDay197 from './pages/AgenticDay197';
import AgenticDay198 from './pages/AgenticDay198';
import AgenticDay199 from './pages/AgenticDay199';
import AgenticDay200 from './pages/AgenticDay200';
import InterviewQuestions from './pages/InterviewQuestions';
import SystemDesignHandbook from './pages/SystemDesignHandbook';
import ReactInterviewQuestions from './pages/ReactInterviewQuestions';
import NextjsInterviewQuestions from './pages/NextjsInterviewQuestions';
import JavaInterviewQuestions from './pages/JavaInterviewQuestions';
import KafkaInterviewQuestions from './pages/KafkaInterviewQuestions';
import MicroservicesInterviewQuestions from './pages/MicroservicesInterviewQuestions';
import DevopsInterviewQuestions from './pages/DevopsInterviewQuestions';
import NodejsInterviewQuestions from './pages/NodejsInterviewQuestions';
import JavaStreamsPuzzles from './pages/JavaStreamsPuzzles';
import SqlQueryPuzzles from './pages/SqlQueryPuzzles';
import SqlInterviewQuestions from './pages/SqlInterviewQuestions';
import MongodbInterviewQuestions from './pages/MongodbInterviewQuestions';
import SpringBootEcommerceRoadmap from './pages/SpringBootEcommerceRoadmap';
import CheatSheets from './pages/CheatSheets';
import BestUdemyCourses from './pages/BestUdemyCourses';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AboutFounder from './pages/AboutFounder';
import RoadmapHome from './pages/RoadmapHome';
import Prerequisites from './pages/Prerequisites';
import PrereqDay from './pages/PrereqDay';
import TypescriptSeries from './pages/TypescriptSeries';
import TypescriptDay from './pages/TypescriptDay';
import ReactSeries from './pages/ReactSeries';
import ReactDay from './pages/ReactDay';
import GitSeries from './pages/GitSeries';
import GitDay from './pages/GitDay';
import NextjsNotesSeries from './pages/NextjsNotesSeries';
import NextjsNotesDay from './pages/NextjsNotesDay';
import JavaRoadmap from './pages/JavaRoadmap';
import DsaNotes from './pages/DsaNotes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/day-000" element={<Day000 />} />
        <Route path="/day-000-mon" element={<Day000Mon />} />
        <Route path="/day-000-tue" element={<Day000Tue />} />
        <Route path="/day-001" element={<Day001 />} />
        <Route path="/day-002" element={<Day002 />} />
        <Route path="/day-003" element={<Day003 />} />
        <Route path="/day-004" element={<Day004 />} />
        <Route path="/day-005" element={<Day005 />} />
        <Route path="/day-006" element={<Day006 />} />
        <Route path="/day-007" element={<Day007 />} />
        <Route path="/day-008" element={<Day008 />} />
        <Route path="/day-009" element={<Day009 />} />
        <Route path="/day-010" element={<Day010 />} />
        <Route path="/day-011" element={<Day011 />} />
        <Route path="/day-012" element={<Day012 />} />
        <Route path="/day-013" element={<Day013 />} />
        <Route path="/day-014" element={<Day014 />} />
        <Route path="/day-015" element={<Day015 />} />
        <Route path="/day-016" element={<Day016 />} />
        <Route path="/day-017" element={<Day017 />} />
        <Route path="/day-018" element={<Day018 />} />
        <Route path="/day-019" element={<Day019 />} />
        <Route path="/day-020" element={<Day020 />} />
        <Route path="/day-021" element={<Day021 />} />
        <Route path="/day-022" element={<Day022 />} />
        <Route path="/day-023" element={<Day023 />} />
        <Route path="/day-024" element={<Day024 />} />
        <Route path="/day-025" element={<Day025 />} />
        <Route path="/day-026" element={<Day026 />} />
        <Route path="/day-027" element={<Day027 />} />
        <Route path="/day-028" element={<Day028 />} />
        <Route path="/day-029" element={<Day029 />} />
        <Route path="/day-030" element={<Day030 />} />
        <Route path="/day-031" element={<Day031 />} />
        <Route path="/day-032" element={<Day032 />} />
        <Route path="/day-033" element={<Day033 />} />
        <Route path="/day-034" element={<Day034 />} />
        <Route path="/day-035" element={<Day035 />} />
        <Route path="/day-036" element={<Day036 />} />
        <Route path="/day-037" element={<Day037 />} />
        <Route path="/day-038" element={<Day038 />} />
        <Route path="/day-039" element={<Day039 />} />
        <Route path="/day-040" element={<Day040 />} />
        <Route path="/day-041" element={<Day041 />} />
        <Route path="/day-042" element={<Day042 />} />
        <Route path="/day-043" element={<Day043 />} />
        <Route path="/day-044" element={<Day044 />} />
        <Route path="/day-045" element={<Day045 />} />
        <Route path="/day-046" element={<Day046 />} />
        <Route path="/day-047" element={<Day047 />} />
        <Route path="/day-048" element={<Day048 />} />
        <Route path="/day-049" element={<Day049 />} />
        <Route path="/day-050" element={<Day050 />} />
        <Route path="/day-051" element={<Day051 />} />
        <Route path="/day-052" element={<Day052 />} />
        <Route path="/day-053" element={<Day053 />} />
        <Route path="/day-054" element={<Day054 />} />
        <Route path="/day-055" element={<Day055 />} />
        <Route path="/day-056" element={<Day056 />} />
        <Route path="/day-057" element={<Day057 />} />
        <Route path="/day-058" element={<Day058 />} />
        <Route path="/day-059" element={<Day059 />} />
        <Route path="/day-060" element={<Day060 />} />
        <Route path="/day-061" element={<Day061 />} />
        <Route path="/day-062" element={<Day062 />} />
        <Route path="/day-063" element={<Day063 />} />
        <Route path="/day-064" element={<Day064 />} />
        <Route path="/day-065" element={<Day065 />} />
        <Route path="/day-066" element={<Day066 />} />
        <Route path="/day-067" element={<Day067 />} />
        <Route path="/day-068" element={<Day068 />} />
        <Route path="/day-069" element={<Day069 />} />
        <Route path="/day-070" element={<Day070 />} />
        <Route path="/day-071" element={<Day071 />} />
        <Route path="/day-072" element={<Day072 />} />
        <Route path="/day-073" element={<Day073 />} />
        <Route path="/day-074" element={<Day074 />} />
        <Route path="/day-075" element={<Day075 />} />
        <Route path="/day-076" element={<Day076 />} />
        <Route path="/day-077" element={<Day077 />} />
        <Route path="/day-078" element={<Day078 />} />
        <Route path="/day-079" element={<Day079 />} />
        <Route path="/day-080" element={<Day080 />} />
        <Route path="/day-081" element={<Day081 />} />
        <Route path="/day-082" element={<Day082 />} />
        <Route path="/day-083" element={<Day083 />} />
        <Route path="/day-084" element={<Day084 />} />
        <Route path="/day-085" element={<Day085 />} />
        <Route path="/day-086" element={<Day086 />} />
        <Route path="/day-087" element={<Day087 />} />
        <Route path="/day-088" element={<Day088 />} />
        <Route path="/day-089" element={<Day089 />} />
        <Route path="/day-090" element={<Day090 />} />
        <Route path="/day-091" element={<Day091 />} />
        <Route path="/day-092" element={<Day092 />} />
        <Route path="/day-093" element={<Day093 />} />
        <Route path="/day-094" element={<Day094 />} />
        <Route path="/day-095" element={<Day095 />} />
        <Route path="/day-096" element={<Day096 />} />
        <Route path="/day-097" element={<Day097 />} />
        <Route path="/day-098" element={<Day098 />} />
        <Route path="/day-099" element={<Day099 />} />
        <Route path="/day-100" element={<Day100 />} />
        <Route path="/day-101" element={<Day101 />} />
        <Route path="/day-102" element={<Day102 />} />
        <Route path="/day-103" element={<Day103 />} />
        <Route path="/day-104" element={<Day104 />} />
        <Route path="/day-105" element={<Day105 />} />
        <Route path="/day-106" element={<Day106 />} />
        <Route path="/day-107" element={<Day107 />} />
        <Route path="/day-108" element={<Day108 />} />
        <Route path="/day-109" element={<Day109 />} />
        <Route path="/day-110" element={<Day110 />} />
        <Route path="/day-111" element={<Day111 />} />
        <Route path="/day-112" element={<Day112 />} />
        <Route path="/day-113" element={<Day113 />} />
        <Route path="/day-114" element={<Day114 />} />
        <Route path="/day-115" element={<Day115 />} />
        <Route path="/day-116" element={<Day116 />} />
        <Route path="/day-117" element={<Day117 />} />
        <Route path="/day-118" element={<Day118 />} />
        <Route path="/day-119" element={<Day119 />} />
        <Route path="/day-120" element={<Day120 />} />
        <Route path="/day-121" element={<Day121 />} />
        <Route path="/day-122" element={<Day122 />} />
        <Route path="/day-123" element={<Day123 />} />
        <Route path="/day-124" element={<Day124 />} />
        <Route path="/day-125" element={<Day125 />} />
        <Route path="/day-126" element={<Day126 />} />
        <Route path="/day-127" element={<Day127 />} />
        <Route path="/day-128" element={<Day128 />} />
        <Route path="/day-129" element={<Day129 />} />
        <Route path="/day-130" element={<Day130 />} />
        <Route path="/day-131" element={<Day131 />} />
        <Route path="/day-132" element={<Day132 />} />
        <Route path="/day-133" element={<Day133 />} />
        <Route path="/day-134" element={<Day134 />} />
        <Route path="/day-135" element={<Day135 />} />
        <Route path="/day-136" element={<Day136 />} />
        <Route path="/day-137" element={<Day137 />} />
        <Route path="/day-138" element={<Day138 />} />
        <Route path="/day-139" element={<Day139 />} />
        <Route path="/day-140" element={<Day140 />} />
        <Route path="/day-141" element={<Day141 />} />
        <Route path="/day-142" element={<Day142 />} />
        <Route path="/day-143" element={<Day143 />} />
        <Route path="/day-144" element={<Day144 />} />
        <Route path="/day-145" element={<Day145 />} />
        <Route path="/day-146" element={<Day146 />} />
        <Route path="/day-147" element={<Day147 />} />
        <Route path="/day-148" element={<Day148 />} />
        <Route path="/day-149" element={<Day149 />} />
        <Route path="/day-150" element={<Day150 />} />
        <Route path="/day-151" element={<Day151 />} />
        <Route path="/day-152" element={<Day152 />} />
        <Route path="/day-153" element={<Day153 />} />
        <Route path="/day-154" element={<Day154 />} />
        <Route path="/day-155" element={<Day155 />} />
        <Route path="/day-156" element={<Day156 />} />
        <Route path="/day-157" element={<Day157 />} />
        <Route path="/day-158" element={<Day158 />} />
        <Route path="/day-159" element={<Day159 />} />
        <Route path="/day-160" element={<Day160 />} />
        <Route path="/day-161" element={<Day161 />} />
        <Route path="/day-162" element={<Day162 />} />
        <Route path="/day-163" element={<Day163 />} />
        <Route path="/day-164" element={<Day164 />} />
        <Route path="/day-165" element={<Day165 />} />
        <Route path="/day-166" element={<Day166 />} />
        <Route path="/day-167" element={<Day167 />} />
        <Route path="/day-168" element={<Day168 />} />
        <Route path="/day-169" element={<Day169 />} />
        <Route path="/day-170" element={<Day170 />} />
        <Route path="/day-171" element={<Day171 />} />
        <Route path="/day-172" element={<Day172 />} />
        <Route path="/day-173" element={<Day173 />} />
        <Route path="/day-174" element={<Day174 />} />
        <Route path="/day-175" element={<Day175 />} />
        <Route path="/day-176" element={<Day176 />} />
        <Route path="/day-177" element={<Day177 />} />
        <Route path="/day-178" element={<Day178 />} />
        <Route path="/day-179" element={<Day179 />} />
        <Route path="/day-180" element={<Day180 />} />
        <Route path="/day-181" element={<Day181 />} />
        <Route path="/day-182" element={<Day182 />} />
        <Route path="/day-183" element={<Day183 />} />
        <Route path="/day-184" element={<Day184 />} />
        <Route path="/day-185" element={<Day185 />} />
        <Route path="/day-186" element={<Day186 />} />
        <Route path="/day-187" element={<Day187 />} />
        <Route path="/day-188" element={<Day188 />} />
        <Route path="/day-189" element={<Day189 />} />
        <Route path="/day-190" element={<Day190 />} />
        <Route path="/day-191" element={<Day191 />} />
        <Route path="/day-192" element={<Day192 />} />
        <Route path="/day-193" element={<Day193 />} />
        <Route path="/day-194" element={<Day194 />} />
        <Route path="/day-195" element={<Day195 />} />
        <Route path="/day-196" element={<Day196 />} />
        <Route path="/day-197" element={<Day197 />} />
        <Route path="/day-198" element={<Day198 />} />
        <Route path="/day-199" element={<Day199 />} />
        <Route path="/day-200" element={<Day200 />} />
        <Route path="/day-201" element={<Day201 />} />
        <Route path="/day-202" element={<Day202 />} />
        <Route path="/day-203" element={<Day203 />} />
        <Route path="/day-204" element={<Day204 />} />
        <Route path="/day-205" element={<Day205 />} />
        <Route path="/day-206" element={<Day206 />} />
        <Route path="/day-207" element={<Day207 />} />
        <Route path="/day-208" element={<Day208 />} />
        <Route path="/day-209" element={<Day209 />} />
        <Route path="/day-210" element={<Day210 />} />
        <Route path="/day-211" element={<Day211 />} />
        <Route path="/day-212" element={<Day212 />} />
        <Route path="/day-213" element={<Day213 />} />
        <Route path="/day-214" element={<Day214 />} />
        <Route path="/day-215" element={<Day215 />} />
        <Route path="/day-216" element={<Day216 />} />
        <Route path="/day-217" element={<Day217 />} />
        <Route path="/day-218" element={<Day218 />} />
        <Route path="/day-219" element={<Day219 />} />
        <Route path="/day-220" element={<Day220 />} />
        <Route path="/day-221" element={<Day221 />} />
        <Route path="/day-222" element={<Day222 />} />
        <Route path="/day-223" element={<Day223 />} />
        <Route path="/day-224" element={<Day224 />} />
        <Route path="/day-225" element={<Day225 />} />
        <Route path="/day-226" element={<Day226 />} />
        <Route path="/day-227" element={<Day227 />} />
        <Route path="/day-228" element={<Day228 />} />
        <Route path="/day-229" element={<Day229 />} />
        <Route path="/day-230" element={<Day230 />} />
        <Route path="/agentic-day-1" element={<AgenticDay01 />} />
        <Route path="/agentic-day-2" element={<AgenticDay02 />} />
        <Route path="/agentic-day-3" element={<AgenticDay03 />} />
        <Route path="/agentic-day-4" element={<AgenticDay04 />} />
        <Route path="/agentic-day-5" element={<AgenticDay05 />} />
        <Route path="/agentic-day-6" element={<AgenticDay06 />} />
        <Route path="/agentic-day-7" element={<AgenticDay07 />} />
        <Route path="/agentic-day-8" element={<AgenticDay08 />} />
        <Route path="/agentic-day-9" element={<AgenticDay09 />} />
        <Route path="/agentic-day-10" element={<AgenticDay10 />} />
        <Route path="/agentic-day-11" element={<AgenticDay11 />} />
        <Route path="/agentic-day-12" element={<AgenticDay12 />} />
        <Route path="/agentic-day-13" element={<AgenticDay13 />} />
        <Route path="/agentic-day-14" element={<AgenticDay14 />} />
        <Route path="/agentic-day-15" element={<AgenticDay15 />} />
        <Route path="/agentic-day-16" element={<AgenticDay16 />} />
        <Route path="/agentic-day-17" element={<AgenticDay17 />} />
        <Route path="/agentic-day-18" element={<AgenticDay18 />} />
        <Route path="/agentic-day-19" element={<AgenticDay19 />} />
        <Route path="/agentic-day-20" element={<AgenticDay20 />} />
        <Route path="/agentic-day-21" element={<AgenticDay21 />} />
        <Route path="/agentic-day-22" element={<AgenticDay22 />} />
        <Route path="/agentic-day-23" element={<AgenticDay23 />} />
        <Route path="/agentic-day-24" element={<AgenticDay24 />} />
        <Route path="/agentic-day-25" element={<AgenticDay25 />} />
        <Route path="/agentic-day-26" element={<AgenticDay26 />} />
        <Route path="/agentic-day-27" element={<AgenticDay27 />} />
        <Route path="/agentic-day-28" element={<AgenticDay28 />} />
        <Route path="/agentic-day-29" element={<AgenticDay29 />} />
        <Route path="/agentic-day-30" element={<AgenticDay30 />} />
        <Route path="/agentic-day-31" element={<AgenticDay31 />} />
        <Route path="/agentic-day-32" element={<AgenticDay32 />} />
        <Route path="/agentic-day-33" element={<AgenticDay33 />} />
        <Route path="/agentic-day-34" element={<AgenticDay34 />} />
        <Route path="/agentic-day-35" element={<AgenticDay35 />} />
        <Route path="/agentic-day-36" element={<AgenticDay36 />} />
        <Route path="/agentic-day-37" element={<AgenticDay37 />} />
        <Route path="/agentic-day-38" element={<AgenticDay38 />} />
        <Route path="/agentic-day-39" element={<AgenticDay39 />} />
        <Route path="/agentic-day-40" element={<AgenticDay40 />} />
        <Route path="/agentic-day-41" element={<AgenticDay41 />} />
        <Route path="/agentic-day-42" element={<AgenticDay42 />} />
        <Route path="/agentic-day-43" element={<AgenticDay43 />} />
        <Route path="/agentic-day-44" element={<AgenticDay44 />} />
        <Route path="/agentic-day-45" element={<AgenticDay45 />} />
        <Route path="/agentic-day-46" element={<AgenticDay46 />} />
        <Route path="/agentic-day-47" element={<AgenticDay47 />} />
        <Route path="/agentic-day-48" element={<AgenticDay48 />} />
        <Route path="/agentic-day-49" element={<AgenticDay49 />} />
        <Route path="/agentic-day-50" element={<AgenticDay50 />} />
        <Route path="/agentic-day-51" element={<AgenticDay51 />} />
        <Route path="/agentic-day-52" element={<AgenticDay52 />} />
        <Route path="/agentic-day-53" element={<AgenticDay53 />} />
        <Route path="/agentic-day-54" element={<AgenticDay54 />} />
        <Route path="/agentic-day-55" element={<AgenticDay55 />} />
        <Route path="/agentic-day-56" element={<AgenticDay56 />} />
        <Route path="/agentic-day-57" element={<AgenticDay57 />} />
        <Route path="/agentic-day-58" element={<AgenticDay58 />} />
        <Route path="/agentic-day-59" element={<AgenticDay59 />} />
        <Route path="/agentic-day-60" element={<AgenticDay60 />} />
        <Route path="/agentic-day-61" element={<AgenticDay61 />} />
        <Route path="/agentic-day-66" element={<AgenticDay66 />} />
        <Route path="/agentic-day-67" element={<AgenticDay67 />} />
        <Route path="/agentic-day-68" element={<AgenticDay68 />} />
        <Route path="/agentic-day-69" element={<AgenticDay69 />} />
        <Route path="/agentic-day-70" element={<AgenticDay70 />} />
        <Route path="/agentic-day-71" element={<AgenticDay71 />} />
        <Route path="/agentic-day-72" element={<AgenticDay72 />} />
        <Route path="/agentic-day-73" element={<AgenticDay73 />} />
        <Route path="/agentic-day-74" element={<AgenticDay74 />} />
        <Route path="/agentic-day-75" element={<AgenticDay75 />} />
        <Route path="/agentic-day-62" element={<AgenticDay62 />} />
        <Route path="/agentic-day-63" element={<AgenticDay63 />} />
        <Route path="/agentic-day-64" element={<AgenticDay64 />} />
        <Route path="/agentic-day-65" element={<AgenticDay65 />} />
        <Route path="/agentic-day-76" element={<AgenticDay76 />} />
        <Route path="/agentic-day-77" element={<AgenticDay77 />} />
        <Route path="/agentic-day-78" element={<AgenticDay78 />} />
        <Route path="/agentic-day-79" element={<AgenticDay79 />} />
        <Route path="/agentic-day-80" element={<AgenticDay80 />} />
        <Route path="/agentic-day-81" element={<AgenticDay81 />} />
        <Route path="/agentic-day-82" element={<AgenticDay82 />} />
        <Route path="/agentic-day-83" element={<AgenticDay83 />} />
        <Route path="/agentic-day-86" element={<AgenticDay86 />} />
        <Route path="/agentic-day-87" element={<AgenticDay87 />} />
        <Route path="/agentic-day-88" element={<AgenticDay88 />} />
        <Route path="/agentic-day-89" element={<AgenticDay89 />} />
        <Route path="/agentic-day-90" element={<AgenticDay90 />} />
        <Route path="/agentic-day-84" element={<AgenticDay84 />} />
        <Route path="/agentic-day-85" element={<AgenticDay85 />} />
        <Route path="/agentic-day-91" element={<AgenticDay91 />} />
        <Route path="/agentic-day-92" element={<AgenticDay92 />} />
        <Route path="/agentic-day-93" element={<AgenticDay93 />} />
        <Route path="/agentic-day-94" element={<AgenticDay94 />} />
        <Route path="/agentic-day-95" element={<AgenticDay95 />} />
        <Route path="/agentic-day-96" element={<AgenticDay96 />} />
        <Route path="/agentic-day-97" element={<AgenticDay97 />} />
        <Route path="/agentic-day-98" element={<AgenticDay98 />} />
        <Route path="/agentic-day-99" element={<AgenticDay99 />} />
        <Route path="/agentic-day-100" element={<AgenticDay100 />} />
        <Route path="/agentic-day-101" element={<AgenticDay101 />} />
        <Route path="/agentic-day-102" element={<AgenticDay102 />} />
        <Route path="/agentic-day-103" element={<AgenticDay103 />} />
        <Route path="/agentic-day-104" element={<AgenticDay104 />} />
        <Route path="/agentic-day-105" element={<AgenticDay105 />} />
        <Route path="/agentic-day-106" element={<AgenticDay106 />} />
        <Route path="/agentic-day-107" element={<AgenticDay107 />} />
        <Route path="/agentic-day-108" element={<AgenticDay108 />} />
        <Route path="/agentic-day-109" element={<AgenticDay109 />} />
        <Route path="/agentic-day-110" element={<AgenticDay110 />} />
        <Route path="/agentic-day-111" element={<AgenticDay111 />} />
        <Route path="/agentic-day-112" element={<AgenticDay112 />} />
        <Route path="/agentic-day-113" element={<AgenticDay113 />} />
        <Route path="/agentic-day-114" element={<AgenticDay114 />} />
        <Route path="/agentic-day-115" element={<AgenticDay115 />} />
        <Route path="/agentic-day-116" element={<AgenticDay116 />} />
        <Route path="/agentic-day-117" element={<AgenticDay117 />} />
        <Route path="/agentic-day-118" element={<AgenticDay118 />} />
        <Route path="/agentic-day-119" element={<AgenticDay119 />} />
        <Route path="/agentic-day-120" element={<AgenticDay120 />} />
        <Route path="/agentic-day-121" element={<AgenticDay121 />} />
        <Route path="/agentic-day-122" element={<AgenticDay122 />} />
        <Route path="/agentic-day-123" element={<AgenticDay123 />} />
        <Route path="/agentic-day-124" element={<AgenticDay124 />} />
        <Route path="/agentic-day-125" element={<AgenticDay125 />} />
        <Route path="/agentic-day-126" element={<AgenticDay126 />} />
        <Route path="/agentic-day-127" element={<AgenticDay127 />} />
        <Route path="/agentic-day-128" element={<AgenticDay128 />} />
        <Route path="/agentic-day-129" element={<AgenticDay129 />} />
        <Route path="/agentic-day-130" element={<AgenticDay130 />} />
        <Route path="/agentic-day-131" element={<AgenticDay131 />} />
        <Route path="/agentic-day-132" element={<AgenticDay132 />} />
        <Route path="/agentic-day-133" element={<AgenticDay133 />} />
        <Route path="/agentic-day-134" element={<AgenticDay134 />} />
        <Route path="/agentic-day-135" element={<AgenticDay135 />} />
        <Route path="/agentic-day-136" element={<AgenticDay136 />} />
        <Route path="/agentic-day-137" element={<AgenticDay137 />} />
        <Route path="/agentic-day-138" element={<AgenticDay138 />} />
        <Route path="/agentic-day-139" element={<AgenticDay139 />} />
        <Route path="/agentic-day-140" element={<AgenticDay140 />} />
        <Route path="/agentic-day-141" element={<AgenticDay141 />} />
        <Route path="/agentic-day-142" element={<AgenticDay142 />} />
        <Route path="/agentic-day-143" element={<AgenticDay143 />} />
        <Route path="/agentic-day-144" element={<AgenticDay144 />} />
        <Route path="/agentic-day-145" element={<AgenticDay145 />} />
        <Route path="/agentic-day-146" element={<AgenticDay146 />} />
        <Route path="/agentic-day-147" element={<AgenticDay147 />} />
        <Route path="/agentic-day-148" element={<AgenticDay148 />} />
        <Route path="/agentic-day-149" element={<AgenticDay149 />} />
        <Route path="/agentic-day-150" element={<AgenticDay150 />} />
        <Route path="/agentic-day-151" element={<AgenticDay151 />} />
        <Route path="/agentic-day-152" element={<AgenticDay152 />} />
        <Route path="/agentic-day-153" element={<AgenticDay153 />} />
        <Route path="/agentic-day-154" element={<AgenticDay154 />} />
        <Route path="/agentic-day-155" element={<AgenticDay155 />} />
        <Route path="/agentic-day-156" element={<AgenticDay156 />} />
        <Route path="/agentic-day-157" element={<AgenticDay157 />} />
        <Route path="/agentic-day-158" element={<AgenticDay158 />} />
        <Route path="/agentic-day-159" element={<AgenticDay159 />} />
        <Route path="/agentic-day-160" element={<AgenticDay160 />} />
        <Route path="/agentic-day-161" element={<AgenticDay161 />} />
        <Route path="/agentic-day-162" element={<AgenticDay162 />} />
        <Route path="/agentic-day-163" element={<AgenticDay163 />} />
        <Route path="/agentic-day-164" element={<AgenticDay164 />} />
        <Route path="/agentic-day-165" element={<AgenticDay165 />} />
        <Route path="/agentic-day-166" element={<AgenticDay166 />} />
        <Route path="/agentic-day-167" element={<AgenticDay167 />} />
        <Route path="/agentic-day-168" element={<AgenticDay168 />} />
        <Route path="/agentic-day-169" element={<AgenticDay169 />} />
        <Route path="/agentic-day-170" element={<AgenticDay170 />} />
        <Route path="/agentic-day-171" element={<AgenticDay171 />} />
        <Route path="/agentic-day-172" element={<AgenticDay172 />} />
        <Route path="/agentic-day-173" element={<AgenticDay173 />} />
        <Route path="/agentic-day-174" element={<AgenticDay174 />} />
        <Route path="/agentic-day-175" element={<AgenticDay175 />} />
        <Route path="/agentic-day-176" element={<AgenticDay176 />} />
        <Route path="/agentic-day-177" element={<AgenticDay177 />} />
        <Route path="/agentic-day-178" element={<AgenticDay178 />} />
        <Route path="/agentic-day-179" element={<AgenticDay179 />} />
        <Route path="/agentic-day-180" element={<AgenticDay180 />} />
        <Route path="/agentic-day-181" element={<AgenticDay181 />} />
        <Route path="/agentic-day-182" element={<AgenticDay182 />} />
        <Route path="/agentic-day-183" element={<AgenticDay183 />} />
        <Route path="/agentic-day-184" element={<AgenticDay184 />} />
        <Route path="/agentic-day-185" element={<AgenticDay185 />} />
        <Route path="/agentic-day-186" element={<AgenticDay186 />} />
        <Route path="/agentic-day-187" element={<AgenticDay187 />} />
        <Route path="/agentic-day-188" element={<AgenticDay188 />} />
        <Route path="/agentic-day-189" element={<AgenticDay189 />} />
        <Route path="/agentic-day-190" element={<AgenticDay190 />} />
        <Route path="/agentic-day-191" element={<AgenticDay191 />} />
        <Route path="/agentic-day-192" element={<AgenticDay192 />} />
        <Route path="/agentic-day-193" element={<AgenticDay193 />} />
        <Route path="/agentic-day-194" element={<AgenticDay194 />} />
        <Route path="/agentic-day-195" element={<AgenticDay195 />} />
        <Route path="/agentic-day-196" element={<AgenticDay196 />} />
        <Route path="/agentic-day-197" element={<AgenticDay197 />} />
        <Route path="/agentic-day-198" element={<AgenticDay198 />} />
        <Route path="/agentic-day-199" element={<AgenticDay199 />} />
        <Route path="/agentic-day-200" element={<AgenticDay200 />} />
        <Route path="/system-design-handbook" element={<SystemDesignHandbook />} />
        <Route path="/interview-questions" element={<InterviewQuestions />} />
        <Route path="/react-interview-questions" element={<ReactInterviewQuestions />} />
        <Route path="/nextjs-interview-questions" element={<NextjsInterviewQuestions />} />
        <Route path="/java-interview-questions" element={<JavaInterviewQuestions />} />
        <Route path="/kafka-interview-questions" element={<KafkaInterviewQuestions />} />
        <Route path="/microservices-interview-questions" element={<MicroservicesInterviewQuestions />} />
        <Route path="/devops-interview-questions" element={<DevopsInterviewQuestions />} />
        <Route path="/nodejs-interview-questions" element={<NodejsInterviewQuestions />} />
        <Route path="/java-streams-puzzles" element={<JavaStreamsPuzzles />} />
        <Route path="/sql-query-puzzles" element={<SqlQueryPuzzles />} />
        <Route path="/sql-interview-questions" element={<SqlInterviewQuestions />} />
        <Route path="/mongodb-interview-questions" element={<MongodbInterviewQuestions />} />
        <Route path="/spring-boot-ecommerce-roadmap" element={<SpringBootEcommerceRoadmap />} />
        <Route path="/cheat-sheets" element={<CheatSheets />} />
        <Route path="/best-udemy-courses" element={<BestUdemyCourses />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="roadmap" element={<RoadmapHome />} />
          <Route path="javascript" element={<Prerequisites />} />
          <Route path="javascript/day/:day" element={<PrereqDay />} />
          <Route path="prerequisites" element={<Navigate to="/javascript" replace />} />
          <Route path="prerequisites/day/:day" element={<Navigate to="/javascript" replace />} />
          <Route path="typescript" element={<TypescriptSeries />} />
          <Route path="typescript/day/:day" element={<TypescriptDay />} />
          <Route path="react" element={<ReactSeries />} />
          <Route path="react/day/:day" element={<ReactDay />} />
          <Route path="git" element={<GitSeries />} />
          <Route path="git/day/:day" element={<GitDay />} />
          <Route path="nextjs-notes" element={<NextjsNotesSeries />} />
          <Route path="nextjs-notes/day/:day" element={<NextjsNotesDay />} />
          <Route path="about-founder" element={<AboutFounder />} />
          <Route path="learn/:slug" element={<Chapter />} />
          <Route path="nextjs" element={<NextjsHome />} />
          <Route path="nextjs/learn/:slug" element={<Chapter track="nextjs" />} />
          <Route path="genai" element={<GenAIHome />} />
          <Route path="agentic-notes" element={<GenAIStudyNotes />} />
          <Route path="genai-day-1" element={<GenaiDay01 />} />
          <Route path="genai-day-2" element={<GenaiDay02 />} />
          <Route path="genai-day-3" element={<GenaiDay03 />} />
          <Route path="genai-day-4" element={<GenaiDay04 />} />
          <Route path="genai-day-5" element={<GenaiDay05 />} />
          <Route path="genai-day-6" element={<GenaiDay06 />} />
          <Route path="genai-day-7" element={<GenaiDay07 />} />
          <Route path="genai-day-8" element={<GenaiDay08 />} />
          <Route path="genai-day-9" element={<GenaiDay09 />} />
          <Route path="genai-day-10" element={<GenaiDay10 />} />
          <Route path="genai-day-11" element={<GenaiDay11 />} />
          <Route path="genai-day-12" element={<GenaiDay12 />} />
          <Route path="genai-day-13" element={<GenaiDay13 />} />
          <Route path="genai-day-14" element={<GenaiDay14 />} />
          <Route path="genai-day-15" element={<GenaiDay15 />} />
          <Route path="genai-day-16" element={<GenaiDay16 />} />
          <Route path="genai-day-17" element={<GenaiDay17 />} />
          <Route path="genai-day-18" element={<GenaiDay18 />} />
          <Route path="genai-day-19" element={<GenaiDay19 />} />
          <Route path="genai-day-20" element={<GenaiDay20 />} />
          <Route path="genai-day-21" element={<GenaiDay21 />} />
          <Route path="genai-day-22" element={<GenaiDay22 />} />
          <Route path="genai-day-23" element={<GenaiDay23 />} />
          <Route path="genai-day-24" element={<GenaiDay24 />} />
          <Route path="genai-day-25" element={<GenaiDay25 />} />
          <Route path="genai-day-26" element={<GenaiDay26 />} />
          <Route path="genai-day-27" element={<GenaiDay27 />} />
          <Route path="genai-day-28" element={<GenaiDay28 />} />
          <Route path="genai-day-29" element={<GenaiDay29 />} />
          <Route path="genai-day-30" element={<GenaiDay30 />} />
          <Route path="genai-day-31" element={<GenaiDay31 />} />
          <Route path="genai-day-32" element={<GenaiDay32 />} />
          <Route path="genai-day-33" element={<GenaiDay33 />} />
          <Route path="genai-day-34" element={<GenaiDay34 />} />
          <Route path="genai-day-35" element={<GenaiDay35 />} />
          <Route path="genai-day-36" element={<GenaiDay36 />} />
          <Route path="genai-day-37" element={<GenaiDay37 />} />
          <Route path="genai-day-38" element={<GenaiDay38 />} />
          <Route path="genai-day-39" element={<GenaiDay39 />} />
          <Route path="genai-day-51" element={<GenaiDay51 />} />
          <Route path="genai-day-52" element={<GenaiDay52 />} />
          <Route path="genai-day-53" element={<GenaiDay53 />} />
          <Route path="genai-day-54" element={<GenaiDay54 />} />
          <Route path="genai-day-55" element={<GenaiDay55 />} />
          <Route path="genai-day-56" element={<GenaiDay56 />} />
          <Route path="genai-day-57" element={<GenaiDay57 />} />
          <Route path="genai-day-58" element={<GenaiDay58 />} />
          <Route path="genai-day-59" element={<GenaiDay59 />} />
          <Route path="genai-day-60" element={<GenaiDay60 />} />
          <Route path="genai-day-71" element={<GenaiDay71 />} />
          <Route path="genai-day-72" element={<GenaiDay72 />} />
          <Route path="genai-day-73" element={<GenaiDay73 />} />
          <Route path="genai-day-74" element={<GenaiDay74 />} />
          <Route path="genai-day-75" element={<GenaiDay75 />} />
          <Route path="genai-day-106" element={<GenaiDay106 />} />
          <Route path="genai-day-107" element={<GenaiDay107 />} />
          <Route path="genai-day-108" element={<GenaiDay108 />} />
          <Route path="genai-day-109" element={<GenaiDay109 />} />
          <Route path="genai-day-110" element={<GenaiDay110 />} />
          <Route path="genai-day-136" element={<GenaiDay136 />} />
          <Route path="genai-day-137" element={<GenaiDay137 />} />
          <Route path="genai-day-138" element={<GenaiDay138 />} />
          <Route path="genai-day-139" element={<GenaiDay139 />} />
          <Route path="genai-day-140" element={<GenaiDay140 />} />
          <Route path="genai/learn/:slug" element={<Chapter track="genai" />} />
          <Route path="python" element={<PythonHome />} />
          <Route path="python/learn/:slug" element={<Chapter track="python" />} />
          <Route path="java" element={<JavaHome />} />
          <Route path="java/roadmap" element={<JavaRoadmap />} />
          <Route path="java/learn/:slug" element={<Chapter track="java" />} />
          <Route path="appsec" element={<AppsecHome />} />
          <Route path="aws" element={<AwsHome />} />
          <Route path="aws/learn/:slug" element={<Chapter track="aws" />} />
          <Route path="devops" element={<DevopsHome />} />
          <Route path="devops/learn/:slug" element={<Chapter track="devops" />} />
          <Route path="k8s" element={<K8sHome />} />
          <Route path="k8s/learn/:slug" element={<Chapter track="k8s" />} />
          <Route path="interview" element={<InterviewHome />} />
          <Route path="interview/dsa-notes" element={<DsaNotes />} />
          <Route path="interview/learn/:slug" element={<Chapter track="interview" />} />
          <Route path="mobile" element={<MobileHome />} />
          <Route path="mobile/learn/:slug" element={<Chapter track="mobile" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
