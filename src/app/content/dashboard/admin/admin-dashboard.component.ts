import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent, LanguageService } from 'app/core';
import Highcharts, * as HighCharts from 'highcharts';
import { DashboardService } from '../service/dashboard.service';
import HC_stock from 'highcharts/modules/stock';
import { NgxSpinnerService } from 'ngx-spinner';
// import HC_fullscreen from 'highcharts/modules/full-screen.js';




export interface piechart {
  name: string;
  y: number;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent extends BaseComponent implements OnInit {

  currentLanguage: string;


  maxValue: any; //max value for graph
  completeSystem: any;
  //count variables
  org_count: any;
  dep_count: any;
  ser_count: any;
  form_count: any;
  app_count: any;
  note_count: any;
  proc_count: any;
  finish_count: any;


  public serviceTitle: string = '';
  public chartTranslations: any = {};
  public servicesPieChartStatistics: piechart[] = [];
  public hejriMonths = ['حوت', 'دلو', 'جدی', 'قوس', 'عقرب', 'میزان', 'سنبله', 'اسد', 'سرطان', 'جوزا', 'ثور', 'حمل'];
  title: string = "this is my title!";
  public pieStatistics= [];
  public columnChart:any;
  public selectedForm:any;
  

  constructor(
    private _translate: TranslateService,
    private _dashboard: DashboardService,
    private _language: LanguageService,
    private spinner:NgxSpinnerService,
  ) {
    super();
    this.currentLanguage = this._translate.store.currentLang;
    this.getDashboardDetails();
  }
  
  ngOnInit(): void {
   
  }

  /**
   * get dashboard details
   */
  getDashboardDetails() {
    this.spinner.show();
    this.isLoading = true;
    this._dashboard.getAdminAll().subscribe((data: any) => {
      this.isLoading = false;
      if (data.count == 0) {
        this._dashboard.warningMessage("No Data found.");
      } else {
        this.completeSystem = data;
        this.org_count = data.organization_count;
        this.dep_count = data.department_count;
        this.ser_count = data.service_count;
        this.form_count = data.form_count;
        this.app_count = data.application_count;
        this.pieStatistics=data.applicationStatistics;
        this.selectedForm=data.applicationStatistics[0].form_id;
        
        console.log('data.applicationStatistics', this.pieStatistics);
        this.pieChartBrowser();
        this.setColumnChartDetails();
    
      }
    });
  }

  pieChartBrowser() {
    let chart = HighCharts.chart('servicesPieChart', {
      chart: {
        plotBackgroundColor: null,
        plotBorderWidth: null,
        plotShadow: false,
        type: 'pie'
      },

      title: {
        text: '',
        useHTML: true
      },
      tooltip: {
        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
      },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true, 
            useHTML: true,
            format: '<b>{point.name}</b>: {point.y}'
          }
        }
      },
      series: [{
        name: 'Percentage',
        type:undefined,
        colorByPoint: true,
        
      }]
    });
    
    chart.showLoading();
    setTimeout(()=> {
      this.startPushingpieChartValues(chart)
      chart.hideLoading();
    }, 1000);
  }


  startPushingpieChartValues(chart){
    let d=[];
    this.pieStatistics.forEach((row)=>{
      (this.currentLanguage)=='fa'? 
      d.push({name:row.dari_name,y:+row.total_requested_applications}):
      d.push({name:row.pashto_name,y:+row.total_requested_applications});
    });
    chart.series[0].setData(d,true);
  }
  


  setColumnChartDetails() {
    this.spinner.hide();
    this._dashboard.statisticByFormId(this.selectedForm).
    subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.count != 0) {
          var toColumnFormat=[]
          data.forEach(element => {
            toColumnFormat.push(element.total_requested_applications);
          });
          //for rtl problem reserve the result
          this.drawColumnChartBrowser(toColumnFormat.slice().reverse());
        }
      }
    );
  }

  drawColumnChartBrowser(data) {
    this.columnChart = Highcharts.chart('applicationFormsColumnChart', {
      title: {
        text: ''
      },
      xAxis: {
        categories: this.hejriMonths
      },
      series: [{
        type: 'column',
        colorByPoint: true,
        data: data,
        showInLegend: true
      }]
    });

    document.getElementById('plain').addEventListener('click', () => {
      this.columnChart.update({
        chart: {
          inverted: false,
          polar: false
        },
        subtitle: {
          text: 'Plain'
        }
      });
    });


    document.getElementById('inverted').addEventListener('click', () => {
      this.columnChart.update({
        chart: {
          inverted: true,
          polar: false
        },
        subtitle: {
          text: 'Inverted'
        }
      });
    });

    document.getElementById('polar').addEventListener('click', () => {
      this.columnChart.update({
        chart: {
          inverted: false,
          polar: true
        },
        subtitle: {
          text: 'Polar'
        }
      });
    });
  }




}
